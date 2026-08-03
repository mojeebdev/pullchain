import { useCallback, useRef } from 'react';
import { usePrivy } from '@privy-io/react-auth';
import type { QuizCompleteResult } from '@/components/game/QuizPanel';

export function useGameSession(difficulty: string, mode: 'learning' | 'elite' = 'learning') {
  const sessionId = useRef<string | null>(null);
  const initGuard = useRef(false);
  const { getAccessToken } = usePrivy();

  const authFetch = useCallback(
    async (url: string, options: RequestInit = {}) => {
      const token = await getAccessToken();
      return fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          ...(options.headers ?? {}),
        },
      });
    },
    [getAccessToken],
  );

  const initSession = useCallback(
    async (restart = false) => {
      // React Strict Mode double-mount guard for non-restart init.
      if (!restart) {
        if (initGuard.current && sessionId.current) {
          return { sessionId: sessionId.current, resumed: true, session: null as null };
        }
        initGuard.current = true;
      }

      try {
        const res = await authFetch('/api/session', {
          method: 'POST',
          body: JSON.stringify({ difficulty, mode, restart: restart || undefined }),
        });
        const data = await res.json();
        if (data.session) {
          sessionId.current = data.session.id;
          return {
            sessionId: data.session.id as string,
            resumed: Boolean(data.resumed),
            session: data.session as {
              id: string;
              seed: string;
              topic_ids: string[];
              lives: number;
              stability: number;
              score: number;
              words_seen: string[];
              status: string;
              quiz_attempts?: unknown[];
            },
          };
        }
      } catch {
        // Silent — caller handles empty sessionId
      }
      return { sessionId: '', resumed: false, session: null };
    },
    [difficulty, mode, authFetch],
  );

  const saveAttempt = useCallback(
    async (topicId: string, result: QuizCompleteResult) => {
      if (!sessionId.current) return null;
      try {
        const res = await authFetch(`/api/session/${sessionId.current}/attempt`, {
          method: 'POST',
          body: JSON.stringify({
            topic_id: topicId,
            answers: result.answers,
            totalTimeMs: result.totalTimeMs,
          }),
        });
        if (!res.ok) return null;
        return (await res.json()) as {
          session: {
            id: string;
            lives: number;
            stability: number;
            score: number;
            words_seen: string[];
            status: string;
          };
          scoring: { correctCount: number; totalQuestions: number; passed: boolean };
        };
      } catch {
        return null;
      }
    },
    [authFetch],
  );

  const saveLeaderboard = useCallback(async () => {
    if (!sessionId.current) return;
    try {
      await authFetch('/api/leaderboard', {
        method: 'POST',
        body: JSON.stringify({ sessionId: sessionId.current }),
      });
    } catch {
      // non-fatal
    }
  }, [authFetch]);

  const clearLocalSession = useCallback(() => {
    sessionId.current = null;
    initGuard.current = false;
  }, []);

  return { initSession, saveAttempt, saveLeaderboard, clearLocalSession, authFetch };
}
