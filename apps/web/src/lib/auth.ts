import type { AuthTokens, LoginRequest } from '@/types';
import { apiRequest } from './api-client';

const ACCESS_TOKEN_KEY = 'accessToken';

/** Browser only. */
export function getAccessToken(): string | null {
  return sessionStorage.getItem(ACCESS_TOKEN_KEY);
}

export async function login(credentials: LoginRequest): Promise<void> {
  const tokens = await apiRequest<AuthTokens>('/auth/login', { method: 'POST', body: credentials });
  sessionStorage.setItem(ACCESS_TOKEN_KEY, tokens.accessToken);
}

export function logout(): void {
  sessionStorage.removeItem(ACCESS_TOKEN_KEY);
}
