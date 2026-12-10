export type ProjectStatus = 'active' | 'completed' | 'planned';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  location?: string | null;
  capacity?: string | null;
  status: ProjectStatus;
  summary: string;
  created_at: string;
}

export interface CreateProjectPayload {
  title: string;
  category: string;
  location?: string;
  capacity?: string;
  status: ProjectStatus;
  summary: string;
}

const DEFAULT_SUPABASE_URL = 'https://vhjmzqdwrezuvocldxrd.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY = 'sb_publishable_AC81kaoEd03CjcpjBfnisg_VNGuT2oA';

function getProjectsEndpoint(): { endpoint: string; headers: Record<string, string> } {
  const customApiUrl = (import.meta.env.VITE_PROJECTS_API_URL as string | undefined)?.trim();
  const supabaseUrl =
    (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() || DEFAULT_SUPABASE_URL;
  const supabaseAnonKey =
    (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() ||
    DEFAULT_SUPABASE_ANON_KEY;

  const endpoint =
    customApiUrl || `${supabaseUrl.replace(/\/$/, '')}/functions/v1/manage-projects`;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (supabaseAnonKey) {
    headers['apikey'] = supabaseAnonKey;
    headers['Authorization'] = `Bearer ${supabaseAnonKey}`;
  }

  return { endpoint, headers };
}

async function parseErrorMessage(response: Response): Promise<string> {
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
  return errorDetail;
}

/**
 * Fetches all public projects from the backend.
 */
export async function fetchProjects(): Promise<ProjectItem[]> {
  const { endpoint, headers } = getProjectsEndpoint();
  const response = await fetch(endpoint, {
    method: 'GET',
    headers,
  });

  if (!response.ok) {
    throw new Error(await parseErrorMessage(response));
  }

  const data = (await response.json()) as { projects?: ProjectItem[] };
  return Array.isArray(data.projects) ? data.projects : [];
}

/**
 * Creates a new project using the admin passphrase header (no user sign-in required).
 */
export async function createProject(
  payload: CreateProjectPayload,
  adminSecret: string,
): Promise<ProjectItem> {
  const { endpoint, headers } = getProjectsEndpoint();
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      ...headers,
      'x-admin-secret': adminSecret,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(await parseErrorMessage(response));
  }

  const data = (await response.json()) as { project: ProjectItem };
  return data.project;
}

/**
 * Removes a project by ID using the admin passphrase header.
 */
export async function deleteProject(id: string, adminSecret: string): Promise<void> {
  const { endpoint, headers } = getProjectsEndpoint();
  const separator = endpoint.includes('?') ? '&' : '?';
  const response = await fetch(`${endpoint}${separator}id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: {
      ...headers,
      'x-admin-secret': adminSecret,
    },
  });

  if (!response.ok) {
    throw new Error(await parseErrorMessage(response));
  }
}

