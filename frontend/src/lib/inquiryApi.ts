export interface InquiryPayload {
  name: string;
  company: string;
  email: string;
  phone?: string;
  product_of_interest: string;
  estimated_quantity?: string;
  delivery_location?: string;
  message?: string;
  consent: boolean;
  website?: string;
}

export interface InquiryResponse {
  id?: string;
  status?: string;
  submitted_at?: string;
  message?: string;
}

/**
 * Submits a commercial inquiry to the configured backend endpoint
 * (defaulting to the Supabase Edge Function when configured).
 * Never uses or exposes a Supabase service-role key.
 */
export async function submitInquiry(payload: InquiryPayload): Promise<InquiryResponse> {
  const customApiUrl = import.meta.env.VITE_INQUIRY_API_URL as string | undefined;
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

  let endpoint = customApiUrl || '/api/inquiries';
  if (!customApiUrl && supabaseUrl) {
    endpoint = `${supabaseUrl.replace(/\/$/, '')}/functions/v1/submit-inquiry`;
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (supabaseAnonKey) {
    headers['apikey'] = supabaseAnonKey;
    headers['Authorization'] = `Bearer ${supabaseAnonKey}`;
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let errorDetail = `Request failed (${response.status})`;
    try {
      const data = await response.json();
      if (data && typeof data.error === 'string') {
        errorDetail = data.error;
      } else if (data && typeof data.message === 'string') {
        errorDetail = data.message;
      }
    } catch {
      // Ignore JSON parse errors on non-JSON error responses
    }
    throw new Error(errorDetail);
  }

  try {
    const data = await response.json();
    return data as InquiryResponse;
  } catch {
    return { status: 'saved' };
  }
}
