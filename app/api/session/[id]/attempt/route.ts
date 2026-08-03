import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireAuthenticatedUser } from '@/lib/auth';
import { apiError, badRequest, notFound, unauthorized } from '@/lib/api';
import { quizAttemptSchema, sessionIdSchema } from '@/lib/validation';
import { certificateThreshold, ELITE_CONFIG, QUIZ_PASSING_SCORE } from '@/lib/game-config';

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const authenticated = await requireAuthenticatedUser(request);
    if (!authenticated) return unauthorized();
    const id = sessionIdSchema.safeParse((await params).id);
    if (!id.success) return notFound();
    const payload = quizAttemptSchema.safeParse(await request.json());
    if (!payload.success) return badRequest();
    const session = await db.session.findFirst({ where: { id: id.data, user_id: authenticated.user.id, status: 'active' } });
    if (!session) return notFound();
    const passed = payload.data.correctCount >= QUIZ_PASSING_SCORE;
    const topicIds = [...new Set([...session.words_seen, payload.data.topic_id])];
    const completed = topicIds.length >= (session.mode === 'elite' ? ELITE_CONFIG.certificateThreshold : certificateThreshold(session.difficulty));
    const [attempt, updated] = await db.$transaction([
      db.quizAttempt.create({ data: { session_id: session.id, topic_id: payload.data.topic_id, answers: payload.data.answers, score: payload.data.correctCount, passed, time_taken: payload.data.totalTimeMs } }),
      db.session.update({ where: { id: session.id }, data: { words_seen: topicIds, score: session.score + payload.data.correctCount, streak: passed ? session.streak + 1 : 0, best_streak: passed ? Math.max(session.best_streak, session.streak + 1) : session.best_streak, lives: passed ? session.lives : Math.max(0, session.lives - 1), stability: passed ? session.stability : Math.max(0, session.stability - 20), status: completed ? 'completed' : session.lives <= 1 ? 'failed' : 'active', ended_at: completed || session.lives <= 1 ? new Date() : null } }),
    ]);
    if (session.mode === 'learning') await db.progress.upsert({ where: { user_id_topic_id_difficulty: { user_id: authenticated.user.id, topic_id: payload.data.topic_id, difficulty: session.difficulty } }, create: { user_id: authenticated.user.id, topic_id: payload.data.topic_id, difficulty: session.difficulty, quiz_score: payload.data.correctCount, attempts: 1, status: passed ? 'passed' : 'learned', completed_at: passed ? new Date() : null }, update: { quiz_score: payload.data.correctCount, attempts: { increment: 1 }, status: passed ? 'passed' : 'learned', completed_at: passed ? new Date() : undefined } });
    return NextResponse.json({ attempt, session: updated });
  } catch (error) { return apiError(error); }
}
