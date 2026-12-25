'use client';

import { useRouter } from 'next/navigation';
import { useCallback } from 'react';
import { ApiError, apiRequest, type ApiRequestOptions } from './api-client';
import { getAccessToken, logout, refreshAccessToken } from './auth';

/**
 * Returns `apiRequest` for the signed-in user.
 * On a 401, attempts to refresh the access token once and retry before signing out.
 */
export function useApiRequest() {
  const router = useRouter();

  return useCallback(
    async <T>(path: string, options: Omit<ApiRequestOptions, 'token'> = {}): Promise<T> => {
      let token = getAccessToken();
      let attemptedRefresh = false;

      if (!token) {
        token = await refreshAccessToken();
        attemptedRefresh = true;
      }

      if (!token) {
        logout();
        router.replace('/login');
        throw new ApiError(401, 'Signed out');
      }

      try {
        return await apiRequest<T>(path, { ...options, token });
      } catch (cause) {
        if (cause instanceof ApiError && cause.status === 401) {
          if (!attemptedRefresh) {
            const refreshed = await refreshAccessToken();
            if (refreshed) {
              try {
                return await apiRequest<T>(path, { ...options, token: refreshed });
              } catch (retryCause) {
                if (retryCause instanceof ApiError && retryCause.status === 401) {
                  logout();
                  router.replace('/login');
                }
                throw retryCause;
              }
            }
          }
          logout();
          router.replace('/login');
        }
        throw cause;
      }
    },
    [router],
  );
}
