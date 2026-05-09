'use client';

import { usePrivy } from '@privy-io/react-auth';
import { useEffect, useState } from 'react';
import { User } from '@prisma/client';

export function useUser() {
  const { user: privyUser } = usePrivy();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!privyUser) {
      setUser(null);
      setLoading(false);
      return;
    }

    const syncUser = async () => {
      try {
        const response = await fetch('/api/auth/sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            privyId: privyUser.id,
            wallet: privyUser.wallet?.address,
            email: privyUser.email?.address,
          }),
        });

        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
        }
      } catch (error) {
        console.error('Failed to sync user:', error);
      } finally {
        setLoading(false);
      }
    };

    syncUser();
  }, [privyUser]);

  return { user, loading, privyUser };
}
