import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireAuthenticatedUser } from '@/lib/auth';
import { apiError, badRequest, unauthorized } from '@/lib/api';
import { difficultySchema, gameModeSchema, leaderboardPostSchema, paginationSchema } from '@/lib/validation';

export async function GET(request: NextRequest) {
  try {
    const difficulty = difficultySchema.safeParse(request.nextUrl.searchParams.get('difficulty'));
    const mode = gameModeSchema.safeParse(request.nextUrl.searchParams.get('mode') ?? 'learning');
    const page = paginationSchema.safeParse({ limit: request.nextUrl.searchParams.get('limit') ?? undefined });
    if (!difficulty.success || !mode.success || !page.success) return badRequest();
    const leaderboard = await db.leaderboardEntry.findMany({
      where: { difficulty: difficulty.data, mode: mode.data },
      include: { user: { select: { id: true, username: true, avatar_seed: true } } },
      orderBy: [{ score: 'desc' }, { time_taken: 'asc' }],
      take: page.data.limit,
    });
    return NextResponse.json({
      leaderboard: leaderboard.map((entry, index) => ({ ...entry, rank: index + 1 })),
    });
  } catch (error) {
    return apiError(error);
  }
}

/** Leaderboard scores derive only from owned completed sessions. */
export async function POST(request: NextRequest) {
  try {
    const authenticated = await requireAuthenticatedUser(request);
    if (!authenticated) return unauthorized();
    const parsed = leaderboardPostSchema.safeParse(await request.json());
    if (!parsed.success) return badRequest();
    const session = await db.session.findFirst({
      where: {
        id: parsed.data.sessionId,
        user_id: authenticated.user.id,
        status: 'completed',
      },
    });
    if (!session) return badRequest('A completed session is required');
    const timeTaken = Math.max(
      0,
      Math.floor(
        ((session.ended_at ?? new Date()).getTime() - session.started_at.getTime()) / 1000,
      ),
    );
    const prior = await db.leaderboardEntry.findFirst({
      where: {
        user_id: authenticated.user.id,
        difficulty: session.difficulty,
        mode: session.mode,
      },
      orderBy: [{ score: 'desc' }, { time_taken: 'asc' }],
    });
    const isBetter =
      !prior ||
      session.score > prior.score ||
      (session.score === prior.score && timeTaken < (prior.time_taken ?? Number.MAX_SAFE_INTEGER));
    const entry = !isBetter
      ? prior
      : prior
        ? await db.leaderboardEntry.update({
            where: { id: prior.id },
            data: { score: session.score, time_taken: timeTaken },
          })
        : await db.leaderboardEntry.create({
            data: {
              user_id: authenticated.user.id,
              difficulty: session.difficulty,
              mode: session.mode,
              score: session.score,
              time_taken: timeTaken,
            },
          });
    return NextResponse.json({ entry });
  } catch (error) {
    return apiError(error);
  }
}
