'use client';

import { useCallback, useEffect, useState } from 'react';
import { ApiError } from './api-client';
import { useApiRequest } from './use-api-request';

interface QueryResult<T> {
  path: string;
  data?: T;
  error?: string;
}

interface ApiQuery<T> {
  data?: T;
  error?: string;
  /** Loads again, keeping the current data on screen until the new data arrives. */
  reload: () => void;
}

/** Loads `path` for the signed-in user. */
export function useApiQuery<T>(path: string): ApiQuery<T> {
  const request = useApiRequest();
  const [result, setResult] = useState<QueryResult<T> | null>(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let stale = false;

    async function load() {
      try {
        const data = await request<T>(path);
        if (!stale) setResult({ path, data });
      } catch (cause) {
        // On a 401 the login page is about to replace this one.
        if (stale || (cause instanceof ApiError && cause.status === 401)) return;
        setResult({ path, error: cause instanceof Error ? cause.message : 'Unknown error' });
      }
    }

    void load();
    return () => {
      stale = true;
    };
  }, [path, request, version]);

  const reload = useCallback(() => setVersion((current) => current + 1), []);

  // Ignore a result that belongs to the previous path.
  const current = result?.path === path ? result : undefined;
  return { data: current?.data, error: current?.error, reload };
}
