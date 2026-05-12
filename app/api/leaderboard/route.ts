import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getPrivyUser } from '@/lib/privy-server';

export async function GET(request: NextRequest) {
  try {
    const difficulty = request.nextUrl.searchParams.get('difficulty');
    const mode       = request.nextUrl.searchParams.get('mode') || 'learning';
    const limit      = Math.min(parseInt(request.nextUrl.searchParams.get('limit') || '50'), 100);

    if (!difficulty) return NextResponse.json({ error: 'Missing difficulty' }, { status: 400 });

    const rawLeaderboard = await prisma.leaderboardEntry.findMany({
      where: { difficulty: difficulty as any, mode: mode as any },
      include: { user: { select: { id: true, username: true, avatar_seed: true } } },
      orderBy: mode === 'elite'
        ? [{ score: 'desc' }, { time_taken: 'asc' }]
        : { score: 'desc' },
      take: limit,
    });

    const leaderboard = rawLeaderboard.map((entry, index) => ({ ...entry, rank: index + 1 }));
    return NextResponse.json({ leaderboard });
  } catch (error: any) {
    console.error('Leaderboard fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch leaderboard' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const privyUser = await getPrivyUser(request);
    if (!privyUser) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { difficulty, mode, score, timeTaken } = await request.json();
    if (!difficulty || score === undefined || timeTaken === undefined) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { privy_id: privyUser.id } });
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    const entry = await prisma.leaderboardEntry.create({
      data: {
        user_id:    user.id,
        difficulty: difficulty as any,
        mode:       (mode as any) || 'learning',
        score,
        time_taken: timeTaken,
      },
      include: { user: { select: { id: true, username: true, avatar_seed: true } } },
    });

    return NextResponse.json({ entry });
  } catch (error: any) {
    console.error('Leaderboard entry error:', error);
    return NextResponse.json({ error: 'Failed to create leaderboard entry' }, { status: 500 });
  }
}
