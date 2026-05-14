
'use client';

import { usePrivy } from '@privy-io/react-auth';
import { useEffect, useState, useRef } from 'react';

interface User {
  id: string;
  privy_id: string;
  wallet: string | null;
  email: string | null;
  username: string;
  avatar_seed: string;
}

export function useUser() {
  const { user: privyUser, ready } = usePrivy(); 
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const syncedRef = useRef<string | null>(null);

  useEffect(() => {
   
    if (!ready) return;

    if (!privyUser) {
      setUser(null);
      setLoading(false);
      return;
    }

    
    if (syncedRef.current === privyUser.id && user) {
      setLoading(false);
      return;
    }

    const syncUser = async () => {
      try {
        setLoading(true);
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
          syncedRef.current = privyUser.id;
        } else {
          console.error('Sync failed');
        }
      } catch (error) {
        console.error('Failed to sync user:', error);
      } finally {
        setLoading(false);
      }
    };

    syncUser();
  }, [privyUser?.id, ready]); 

 
  return { user, loading: !ready || loading, privyUser, ready };
}