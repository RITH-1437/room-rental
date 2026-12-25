import type { AuthTokens, LoginRequest, Role } from '@/types';
import { ApiError, apiRequest } from './api-client';

const ACCESS_TOKEN_KEY = 'accessToken';
const REFRESH_TOKEN_KEY = 'refreshToken';

export interface SessionUser {
  email: string;
  role: Role;
}

let refreshInFlight: Promise<string | null> | null = null;

function isBrowser(): boolean {
  return typeof window !== 'undefined';
}

/** Browser only. */
export function getAccessToken(): string | null {
  if (!isBrowser()) return null;
  return sessionStorage.getItem(ACCESS_TOKEN_KEY);
}

/** Browser only. */
export function getRefreshToken(): string | null {
  if (!isBrowser()) return null;
  return sessionStorage.getItem(REFRESH_TOKEN_KEY);
}

function storeTokens(tokens: AuthTokens): void {
  if (!isBrowser()) return;
  sessionStorage.setItem(ACCESS_TOKEN_KEY, tokens.accessToken);
  if (tokens.refreshToken) {
    sessionStorage.setItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
  }
}

export async function login(credentials: LoginRequest): Promise<void> {
  const tokens = await apiRequest<AuthTokens>('/auth/login', {
    method: 'POST',
    body: credentials,
  });
  storeTokens(tokens);
}

export function logout(): void {
  if (!isBrowser()) return;
  sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  sessionStorage.removeItem(REFRESH_TOKEN_KEY);
}

/**
 * Refreshes the access token using the stored refresh token.
 * Deduplicates concurrent refresh attempts. Clears tokens if the API rejects the refresh token, but
 * keeps them and throws if the API can't be reached, so a short outage doesn't sign anyone out.
 */
export async function refreshAccessToken(): Promise<string | null> {
  if (refreshInFlight) return refreshInFlight;

  const refreshToken = getRefreshToken();
  if (!refreshToken) {
    logout();
    return null;
  }

  refreshInFlight = (async () => {
    try {
      const tokens = await apiRequest<AuthTokens>('/auth/refresh', {
        method: 'POST',
        body: { refreshToken },
      });
      if (!tokens?.accessToken) {
        logout();
        return null;
      }
      storeTokens(tokens);
      return tokens.accessToken;
    } catch (cause) {
      if (!(cause instanceof ApiError) || cause.status >= 500) throw cause;
      logout();
      return null;
    } finally {
      refreshInFlight = null;
    }
  })();

  return refreshInFlight;
}

function decodeBase64Url(segment: string): string {
  const base64 = segment.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

/** Safely decodes the JWT payload from sessionStorage (client-side only). */
export function getSessionUser(): SessionUser | null {
  const token = getAccessToken();
  if (!token) return null;

  const parts = token.split('.');
  if (parts.length < 2 || !parts[1]) return null;

  try {
    const payload = JSON.parse(decodeBase64Url(parts[1])) as {
      email?: unknown;
      role?: unknown;
    };
    if (typeof payload.email === 'string' && typeof payload.role === 'string') {
      return { email: payload.email, role: payload.role as Role };
    }
    return null;
  } catch {
    return null;
  }
}
