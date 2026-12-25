'use client';

import { useRouter } from 'next/navigation';
import { useCallback } from 'react';
import { ApiError, apiRequest, type ApiRequestOptions } from './api-client';
import { getAccessToken, logout } from './auth';

/** Returns `apiRequest` for the signed-in user. A 401 also sends them to the login page. */
export function useApiRequest() {
  const router = useRouter();

  return useCallback(
    async <T>(path: string, options: Omit<ApiRequestOptions, 'token'> = {}): Promise<T> => {
      try {
        const token = getAccessToken();
        if (!token) throw new ApiError(401, 'Signed out');
        return await apiRequest<T>(path, { ...options, token });
      } catch (cause) {
        if (cause instanceof ApiError && cause.status === 401) {
          logout();
          router.replace('/login');
        }
        throw cause;
      }
    },
    [router],
  );
}
