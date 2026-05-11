import { useCallback, useRef } from 'react';
import { usePrivy } from '@privy-io/react-auth';

export function useGameSession(difficulty: string) {
  const sessionId = useRef<string | null>(null);
  const { getAccessToken } = usePrivy();

  const authFetch = useCallback(async (url: string, options: RequestInit = {}) => {
    const token = await getAccessToken();
    return fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        ...(options.headers ?? {}),
      },
    });
  }, [getAccessToken]);

  const initSession = useCallback(async () => {
    try {
      const res  = await authFetch('/api/session', {
        method: 'POST',
        body: JSON.stringify({ difficulty }),
      });
      const data = await res.json();
      if (data.session) {
        sessionId.current = data.session.id;
        return {
          sessionId: data.session.id,
          resumed:   data.resumed,
          state: data.resumed ? {
            lives:      data.session.lives,
            stability:  data.session.stability,
            score:      data.session.score,
            words_seen: data.session.words_seen,
          } : undefined,
        };
      }
    } catch (e) { console.error('initSession:', e); }
    return { sessionId: '', resumed: false };
  }, [difficulty, authFetch]);

  const updateSession = useCallback(async (patch: {
    lives?: number; stability?: number; score?: number;
    words_seen?: string[]; status?: string; ended_at?: string;
  }) => {
    if (!sessionId.current) return;
    try {
      await authFetch(`/api/session/${sessionId.current}`, {
        method: 'PATCH',
        body: JSON.stringify(patch),
      });
    } catch (e) { console.error('updateSession:', e); }
  }, [authFetch]);

  const saveAttempt = useCallback(async (payload: {
    topic_id: string; answers: unknown;
    score: number; passed: boolean; time_taken: number;
  }) => {
    if (!sessionId.current) return;
    try {
      await authFetch(`/api/session/${sessionId.current}/attempt`, {
        method: 'POST',
        body: JSON.stringify({ ...payload, difficulty }),
      });
    } catch (e) { console.error('saveAttempt:', e); }
  }, [difficulty, authFetch]);

  const endSession = useCallback(async (survived: boolean) => {
    await updateSession({ status: survived ? 'completed' : 'failed', ended_at: new Date().toISOString() });
    sessionId.current = null;
  }, [updateSession]);

  return { initSession, updateSession, saveAttempt, endSession };
}