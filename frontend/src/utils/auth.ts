// ── Auth utilities ──────────────────────────────────
const API_BASE = 'http://127.0.0.1:5001';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: string;
  token: string;
  loggedIn: boolean;
}

/**
 * Returns the logged-in user from localStorage, or null if not authenticated.
 */
export function getStoredUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem('biceps-user');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.loggedIn && parsed.token) return parsed;
    }
  } catch { /* ignore */ }
  return null;
}

/**
 * Returns the JWT token string, or empty string if not logged in.
 */
export function getToken(): string {
  return getStoredUser()?.token ?? '';
}

/**
 * Builds headers with JWT Authorization for API calls.
 */
export function authHeaders(): Record<string, string> {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

/**
 * Fetch wrapper that automatically includes auth headers.
 * Returns the parsed JSON response.
 */
export async function apiFetch<T = unknown>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      ...authHeaders(),
      ...(options?.headers ?? {}),
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(err.message || `HTTP ${res.status}`);
  }
  return res.json();
}
