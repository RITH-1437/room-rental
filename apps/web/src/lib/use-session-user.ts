'use client';

import { useEffect, useState } from 'react';
import { getSessionUser, type SessionUser } from './auth';

/** Hydration-safe hook returning the signed-in user decoded from sessionStorage. */
export function useSessionUser(): SessionUser | null {
  const [user, setUser] = useState<SessionUser | null>(null);

  useEffect(() => {
    setUser(getSessionUser());
  }, []);

  return user;
}
