'use client';

import { usePrivy } from '@privy-io/react-auth';
import { useCallback, useEffect, useRef, useState } from 'react';

interface User {
  id: string;
  privy_id: string;
  wallet: string | null;
  email: string | null;
  username: string;
  avatar_seed: string;
}

export function useUser() {
  const { user: privyUser, ready, getAccessToken } = usePrivy();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const syncedForRef = useRef<string | null>(null);
  const inFlightRef = useRef(false);
  const failCountRef = useRef(0);

  const sync = useCallback(async (privyId: string) => {
    if (inFlightRef.current) return;
    if (syncedForRef.current === privyId) {
      setLoading(false);
      return;
    }
    if (failCountRef.current >= 3) {
      setLoading(false);
      return;
    }

    inFlightRef.current = true;
    setLoading(true);

    try {
      const token = await getAccessToken();
      if (!token) {
        failCountRef.current += 1;
        return;
      }

      const response = await fetch('/api/auth/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({}),
      });

      if (!response.ok) {
        failCountRef.current += 1;
        return;
      }

      const data = (await response.json()) as { user?: User };
      if (!data.user) {
        failCountRef.current += 1;
        return;
      }

      setUser(data.user);
      syncedForRef.current = privyId;
      failCountRef.current = 0;
    } catch {
      failCountRef.current += 1;
    } finally {
      inFlightRef.current = false;
      setLoading(false);
    }
  }, [getAccessToken]);

  useEffect(() => {
    if (!ready) return;

    if (!privyUser) {
      setUser(null);
      setLoading(false);
      syncedForRef.current = null;
      failCountRef.current = 0;
      return;
    }

    void sync(privyUser.id);
  }, [ready, privyUser?.id, sync]);

  return { user, loading: !ready || loading, privyUser, ready };
}
