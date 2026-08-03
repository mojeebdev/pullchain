import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireAuthenticatedUser } from '@/lib/auth';
import { apiError, badRequest, notFound, unauthorized } from '@/lib/api';
import { quizAttemptSchema, sessionIdSchema } from '@/lib/validation';
import { findWord } from '@/lib/session-topics';
import { scoreQuizAttempt } from '@/lib/quiz/score';
import { applyAttemptToSession } from '@/lib/session-state';
import type { Difficulty, GameMode } from '@/lib/game-config';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const authenticated = await requireAuthenticatedUser(request);
    if (!authenticated) return unauthorized();

    const id = sessionIdSchema.safeParse((await params).id);
    if (!id.success) return notFound();

    const payload = quizAttemptSchema.safeParse(await request.json());
    if (!payload.success) return badRequest();

    const session = await db.session.findFirst({
      where: {
        id: id.data,
        user_id: authenticated.user.id,
        status: 'active',
      },
    });
    if (!session) return notFound();

    const topicId = payload.data.topic_id;

    // Topic must belong to this session's ordered tower.
    if (session.topic_ids.length > 0 && !session.topic_ids.includes(topicId)) {
      return badRequest('Topic is not part of this session');
    }
    // Prevent double-counting the same block.
    if (session.words_seen.includes(topicId)) {
      return badRequest('Topic already completed in this session');
    }

    const word = findWord(
      session.mode as GameMode,
      session.difficulty as Difficulty,
      topicId,
    );
    if (!word) return badRequest('Unknown topic');

    // Server re-score from word bank + selected option text (ignore client correct flags).
    const { scored, correctCount, totalQuestions, passed } = scoreQuizAttempt(
      word,
      payload.data.answers.map((a) => ({
        questionId: a.questionId,
        selectedIndex: a.selectedIndex,
        selectedText: a.selectedText,
        responseTimeMs: a.responseTimeMs,
      })),
    );

    const totalTimeMs =
      payload.data.totalTimeMs ??
      scored.reduce((sum, a) => sum + a.responseTimeMs, 0);

    const next = applyAttemptToSession(
      {
        difficulty: session.difficulty as Difficulty,
        mode: session.mode as GameMode,
        seed: session.seed,
        topic_ids: session.topic_ids,
        lives: session.lives,
        stability: session.stability,
        score: session.score,
        streak: session.streak,
        best_streak: session.best_streak,
        words_seen: session.words_seen,
        status: session.status as 'active' | 'completed' | 'failed',
      },
      topicId,
      correctCount,
      passed,
    );

    const evidence = scored.map(({ questionId, selectedIndex, selectedText, responseTimeMs, correct }) => ({
      questionId,
      selectedIndex,
      selectedText,
      responseTimeMs,
      correct,
    }));

    const [attempt, updated] = await db.$transaction([
      db.quizAttempt.create({
        data: {
          session_id: session.id,
          topic_id: topicId,
          answers: evidence,
          score: correctCount,
          passed,
          time_taken: totalTimeMs,
        },
      }),
      db.session.update({
        where: { id: session.id },
        data: {
          words_seen: next.words_seen,
          score: next.score,
          streak: next.streak,
          best_streak: next.best_streak,
          lives: next.lives,
          stability: next.stability,
          status: next.status,
          ended_at: next.ended ? new Date() : null,
          current_block_index: next.words_seen.length,
        },
      }),
    ]);

    // Elite mode never writes learning progress.
    if (session.mode === 'learning') {
      await db.progress.upsert({
        where: {
          user_id_topic_id_difficulty: {
            user_id: authenticated.user.id,
            topic_id: topicId,
            difficulty: session.difficulty,
          },
        },
        create: {
          user_id: authenticated.user.id,
          topic_id: topicId,
          difficulty: session.difficulty,
          quiz_score: correctCount,
          attempts: 1,
          status: passed ? 'passed' : 'learned',
          completed_at: passed ? new Date() : null,
        },
        update: {
          quiz_score: correctCount,
          attempts: { increment: 1 },
          status: passed ? 'passed' : 'learned',
          completed_at: passed ? new Date() : undefined,
        },
      });
    }

    return NextResponse.json({
      attempt,
      session: updated,
      scoring: {
        correctCount,
        totalQuestions,
        passed,
        dangerous: next.dangerous,
      },
    });
  } catch (error) {
    return apiError(error);
  }
}
