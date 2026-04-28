const PROXY_BASE = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/tfb-proxy`;

let apiToken: string | null = null;

export function setApiToken(token: string) {
  apiToken = token;
}

export function getApiToken() {
  return apiToken;
}

export function clearApiToken() {
  apiToken = null;
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
    ...(options.headers as Record<string, string>),
  };

  if (apiToken) {
    headers['X-TFB-Token'] = apiToken;
  }

  const res = await fetch(`${PROXY_BASE}${path}`, { ...options, headers });

  if (!res.ok) {
    let errorBody: unknown;
    try { errorBody = await res.json(); } catch { errorBody = res.statusText; }
    const message = typeof errorBody === 'object' && errorBody !== null
      ? JSON.stringify(errorBody)
      : String(errorBody);
    throw new Error(message);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

export const api = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body: unknown) => request<T>(path, { method: 'POST', body: JSON.stringify(body) }),
  put: <T>(path: string, body: unknown) => request<T>(path, { method: 'PUT', body: JSON.stringify(body) }),
  patch: <T>(path: string, body: unknown) => request<T>(path, { method: 'PATCH', body: JSON.stringify(body) }),
  delete: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
};
