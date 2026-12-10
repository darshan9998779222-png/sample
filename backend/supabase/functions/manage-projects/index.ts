import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';

const ALLOWED_STATUSES = new Set(['active', 'completed', 'planned']);
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function getCorsHeaders(): Record<string, string> {
  const allowedOrigin = Deno.env.get('ALLOWED_ORIGIN') || '*';
  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-admin-secret',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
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
  return value.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim();
}

function constantTimeEquals(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

function verifyAdminSecret(req: Request): Response | null {
  const expectedSecret = Deno.env.get('ADMIN_SECRET');
  if (!expectedSecret) {
    console.error('Missing ADMIN_SECRET environment variable.');
    return jsonResponse(500, { error: 'Server configuration error: ADMIN_SECRET is not set.' });
  }

  const providedSecret = req.headers.get('x-admin-secret') ?? '';
  if (!providedSecret || !constantTimeEquals(providedSecret, expectedSecret)) {
    return jsonResponse(401, { error: 'Invalid or missing admin passphrase.' });
  }

  return null;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: getCorsHeaders() });
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

  if (!supabaseUrl || !serviceRoleKey) {
    console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variable.');
    return jsonResponse(500, { error: 'Server configuration error.' });
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false },
  });

  if (req.method === 'GET') {
    const { data, error } = await supabase
      .from('projects')
      .select('id, title, category, location, capacity, status, summary, created_at')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Failed to fetch projects:', error);
      return jsonResponse(500, { error: 'Unable to load projects right now.' });
    }

    return jsonResponse(200, { projects: data ?? [] });
  }

  if (req.method === 'POST') {
    const authError = verifyAdminSecret(req);
    if (authError) return authError;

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

    const title = sanitizeText(payload.title);
    const category = sanitizeText(payload.category);
    const location = sanitizeText(payload.location);
    const capacity = sanitizeText(payload.capacity);
    const status = sanitizeText(payload.status || 'active').toLowerCase();
    const summary = sanitizeText(payload.summary);

    if (!title || title.length > 140) {
      return jsonResponse(400, { error: 'Project title is required and must be 140 characters or fewer.' });
    }
    if (!category || category.length > 80) {
      return jsonResponse(400, { error: 'Category is required and must be 80 characters or fewer.' });
    }
    if (location.length > 120) {
      return jsonResponse(400, { error: 'Location must be 120 characters or fewer.' });
    }
    if (capacity.length > 120) {
      return jsonResponse(400, { error: 'Capacity must be 120 characters or fewer.' });
    }
    if (!ALLOWED_STATUSES.has(status)) {
      return jsonResponse(400, { error: 'Status must be active, completed, or planned.' });
    }
    if (!summary || summary.length > 2000) {
      return jsonResponse(400, { error: 'Summary is required and must be 2000 characters or fewer.' });
    }

    const { data, error } = await supabase
      .from('projects')
      .insert({
        title,
        category,
        location: location || null,
        capacity: capacity || null,
        status,
        summary,
      })
      .select('id, title, category, location, capacity, status, summary, created_at')
      .single();

    if (error) {
      console.error('Failed to create project:', error);
      return jsonResponse(500, { error: 'Unable to save project right now.' });
    }

    return jsonResponse(201, { project: data });
  }

  if (req.method === 'DELETE') {
    const authError = verifyAdminSecret(req);
    if (authError) return authError;

    const url = new URL(req.url);
    let id = sanitizeText(url.searchParams.get('id'));

    if (!id) {
      try {
        const body = (await req.json()) as Record<string, unknown>;
        id = sanitizeText(body?.id);
      } catch {
        // No JSON body provided
      }
    }

    if (!id || !UUID_REGEX.test(id)) {
      return jsonResponse(400, { error: 'A valid project id is required.' });
    }

    const { error } = await supabase.from('projects').delete().eq('id', id);

    if (error) {
      console.error('Failed to delete project:', error);
      return jsonResponse(500, { error: 'Unable to remove project right now.' });
    }

    return jsonResponse(200, { deleted: id });
  }

  return jsonResponse(405, { error: 'Method not allowed. Use GET, POST, or DELETE.' });
});

