import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';

const ALLOWED_PRODUCTS = new Set([
  'tyre-pyrolysis-oil',
  'recovered-carbon-black',
  'both',
  'general',
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

function getCorsHeaders(): Record<string, string> {
  const allowedOrigin = Deno.env.get('ALLOWED_ORIGIN') || '*';
  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };
}

function jsonResponse(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...getCorsHeaders(),
      'Content-Type': 'application/json',
    },
  });
}

function sanitizeText(value: unknown): string {
  if (typeof value !== 'string') return '';
  // Strip ASCII control characters except newlines/tabs, then trim
  return value.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim();
}

async function hashIp(ip: string): Promise<string> {
  const data = new TextEncoder().encode(ip);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: getCorsHeaders() });
  }

  if (req.method !== 'POST') {
    return jsonResponse(405, { error: 'Method not allowed. Use POST.' });
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

  if (!supabaseUrl || !serviceRoleKey) {
    console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variable.');
    return jsonResponse(500, { error: 'Server configuration error.' });
  }

  let payload: Record<string, unknown>;
  try {
    const rawBody = await req.text();
    if (rawBody.length > 16_384) {
      return jsonResponse(413, { error: 'Request payload is too large.' });
    }
    payload = JSON.parse(rawBody);
  } catch {
    return jsonResponse(400, { error: 'Invalid JSON request body.' });
  }

  // Honeypot bot check
  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    return jsonResponse(400, { error: 'Invalid inquiry submission.' });
  }

  // Validate and sanitize fields
  const name = sanitizeText(payload.name);
  const company = sanitizeText(payload.company);
  const email = sanitizeText(payload.email).toLowerCase();
  const phone = sanitizeText(payload.phone);
  const product = sanitizeText(payload.product_of_interest);
  const estimatedQuantity = sanitizeText(payload.estimated_quantity);
  const deliveryLocation = sanitizeText(payload.delivery_location);
  const message = sanitizeText(payload.message);
  const consent = payload.consent === true;

  if (!name || name.length > 120) {
    return jsonResponse(400, { error: 'Name is required and must be 120 characters or fewer.' });
  }
  if (!company || company.length > 160) {
    return jsonResponse(400, { error: 'Company is required and must be 160 characters or fewer.' });
  }
  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    return jsonResponse(400, { error: 'A valid work email address is required.' });
  }
  const phoneDigits = phone.replace(/\D/g, '');
  if (!phone || !/^[+\d\s().-]+$/.test(phone) || phoneDigits.length < 7 || phone.length > 40) {
    return jsonResponse(400, { error: 'A valid phone number (at least 7 digits) is required.' });
  }
  if (!ALLOWED_PRODUCTS.has(product)) {
    return jsonResponse(400, { error: 'Please select a supported product of interest.' });
  }
  if (!estimatedQuantity || estimatedQuantity.length > 120) {
    return jsonResponse(400, { error: 'Estimated quantity is required and must be 120 characters or fewer.' });
  }
  if (!deliveryLocation || deliveryLocation.length > 160) {
    return jsonResponse(400, { error: 'Delivery location is required and must be 160 characters or fewer.' });
  }
  if (!message || message.length < 5 || message.length > 2000) {
    return jsonResponse(400, { error: 'Message is required (5 to 2000 characters).' });
  }
  if (!consent) {
    return jsonResponse(400, { error: 'Consent is required before submitting an inquiry.' });
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false },
  });

  // IP-based rate limiting
  const clientIp =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('cf-connecting-ip') ||
    'unknown';
  const ipHash = await hashIp(clientIp);
  const now = new Date();

  const { data: existingRate } = await supabase
    .from('inquiry_rate_limits')
    .select('window_start, request_count')
    .eq('ip_hash', ipHash)
    .maybeSingle();

  if (existingRate) {
    const windowStart = new Date(existingRate.window_start);
    const elapsed = now.getTime() - windowStart.getTime();
    if (elapsed < RATE_LIMIT_WINDOW_MS) {
      if (existingRate.request_count >= RATE_LIMIT_MAX_REQUESTS) {
        return jsonResponse(429, {
          error: 'Too many inquiries submitted recently. Please wait 15 minutes and try again.',
        });
      }
      await supabase
        .from('inquiry_rate_limits')
        .update({ request_count: existingRate.request_count + 1 })
        .eq('ip_hash', ipHash);
    } else {
      await supabase
        .from('inquiry_rate_limits')
        .update({ window_start: now.toISOString(), request_count: 1 })
        .eq('ip_hash', ipHash);
    }
  } else {
    await supabase
      .from('inquiry_rate_limits')
      .insert({ ip_hash: ipHash, window_start: now.toISOString(), request_count: 1 });
  }

  // Insert validated inquiry
  const { data, error } = await supabase
    .from('inquiries')
    .insert({
      name,
      company,
      work_email: email,
      phone: phone || null,
      product_of_interest: product,
      estimated_quantity: estimatedQuantity || null,
      delivery_location: deliveryLocation || null,
      message: message || null,
      consent: true,
    })
    .select('id, submitted_at')
    .single();

  if (error || !data) {
    console.error('Database insert failed:', error?.message);
    return jsonResponse(500, { error: 'Could not save your inquiry. Please try again later.' });
  }

  return jsonResponse(201, {
    id: data.id,
    status: 'saved',
    submitted_at: data.submitted_at,
    message: 'Inquiry saved successfully.',
  });
});

