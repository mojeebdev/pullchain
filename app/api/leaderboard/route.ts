import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireAuthenticatedUser } from '@/lib/auth';
import { apiError, badRequest, unauthorized } from '@/lib/api';
import { difficultySchema, gameModeSchema, paginationSchema, sessionIdSchema } from '@/lib/validation';

export async function GET(request: NextRequest) {
  try {
    const difficulty = difficultySchema.safeParse(request.nextUrl.searchParams.get('difficulty'));
    const mode = gameModeSchema.safeParse(request.nextUrl.searchParams.get('mode') ?? 'learning');
    const page = paginationSchema.safeParse({ limit: request.nextUrl.searchParams.get('limit') ?? undefined });
    if (!difficulty.success || !mode.success || !page.success) return badRequest();
    const leaderboard = await db.leaderboardEntry.findMany({ where: { difficulty: difficulty.data, mode: mode.data }, include: { user: { select: { id: true, username: true, avatar_seed: true } } }, orderBy: mode.data === 'elite' ? [{ score: 'desc' }, { time_taken: 'asc' }] : [{ score: 'desc' }, { time_taken: 'asc' }], take: page.data.limit });
    return NextResponse.json({ leaderboard: leaderboard.map((entry, index) => ({ ...entry, rank: index + 1 })) });
  } catch (error) { return apiError(error); }
}

export async function POST(request: NextRequest) {
  try {
    const authenticated = await requireAuthenticatedUser(request);
    if (!authenticated) return unauthorized();
    const body = await request.json() as { sessionId?: unknown };
    const sessionId = sessionIdSchema.safeParse(body.sessionId);
    if (!sessionId.success) return badRequest();
    const session = await db.session.findFirst({ where: { id: sessionId.data, user_id: authenticated.user.id, status: 'completed' } });
    if (!session) return badRequest('A completed session is required');
    const timeTaken = Math.max(0, Math.floor(((session.ended_at ?? new Date()).getTime() - session.started_at.getTime()) / 1000));
    const prior = await db.leaderboardEntry.findFirst({ where: { user_id: authenticated.user.id, difficulty: session.difficulty, mode: session.mode }, orderBy: [{ score: 'desc' }, { time_taken: 'asc' }] });
    const entry = prior && (prior.score > session.score || (prior.score === session.score && (prior.time_taken ?? Number.MAX_SAFE_INTEGER) <= timeTaken)) ? prior : prior ? await db.leaderboardEntry.update({ where: { id: prior.id }, data: { score: session.score, time_taken: timeTaken } }) : await db.leaderboardEntry.create({ data: { user_id: authenticated.user.id, difficulty: session.difficulty, mode: session.mode, score: session.score, time_taken: timeTaken } });
    return NextResponse.json({ entry });
  } catch (error) { return apiError(error); }
}
