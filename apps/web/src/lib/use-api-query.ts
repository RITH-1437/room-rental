'use client';

import { useCallback, useEffect, useState } from 'react';
import { ApiError } from './api-client';
import { useApiRequest } from './use-api-request';

interface QueryState<T> {
  data?: T;
  error?: string;
  isLoading: boolean;
}

interface ApiQuery<T> {
  data?: T;
  error?: string;
  isLoading: boolean;
  /** Loads again, keeping the current data on screen until the new data arrives. */
  reload: () => void;
}

/** Loads `path` for the signed-in user, keeping previous data visible while fetching new pages. */
export function useApiQuery<T>(path: string): ApiQuery<T> {
  const request = useApiRequest();
  const [state, setState] = useState<QueryState<T>>({ isLoading: true });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let stale = false;

    setState((prev) => ({
      data: prev.data,
      error: undefined,
      isLoading: true,
    }));

    async function load() {
      try {
        const data = await request<T>(path);
        if (!stale) setState({ data, error: undefined, isLoading: false });
      } catch (cause) {
        // On a 401 the login page is about to replace this one.
        if (stale || (cause instanceof ApiError && cause.status === 401)) return;
        setState((prev) => ({
          data: prev.data,
          error: cause instanceof Error ? cause.message : 'Unknown error',
          isLoading: false,
        }));
      }
    }

    void load();
    return () => {
      stale = true;
    };
  }, [path, request, version]);

  const reload = useCallback(() => setVersion((current) => current + 1), []);

  return { data: state.data, error: state.error, isLoading: state.isLoading, reload };
}
