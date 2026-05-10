import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

interface LeaderboardEntryWithUser {
  id: string;
  score: number;
  time_taken: number | null;
  rank: number;
  user: {
    id: string;
    username: string;
    avatar_seed: string;
  };
}

export async function GET(request: NextRequest) {
  try {
    const difficulty = request.nextUrl.searchParams.get('difficulty');
    const mode = request.nextUrl.searchParams.get('mode') || 'learning';
    const limit = Math.min(parseInt(request.nextUrl.searchParams.get('limit') || '50'), 100);

    if (!difficulty) {
      return NextResponse.json(
        { error: 'Missing difficulty parameter' },
        { status: 400 }
      );
    }

    const rawLeaderboard = await prisma.leaderboardEntry.findMany({
      where: {
        difficulty: difficulty as any,
        mode: mode as any,
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            avatar_seed: true,
          },
        },
      },
      orderBy:
        mode === 'elite'
          ? [{ score: 'desc' }, { time_taken: 'asc' }]
          : { score: 'desc' },
      take: limit,
    });

    // Fixed: Explicit type on the map parameter
    const leaderboard: LeaderboardEntryWithUser[] = rawLeaderboard.map(
      (entry: any, index: number) => ({
        ...entry,
        rank: index + 1,
      })
    );

    return NextResponse.json({ leaderboard }, { status: 200 });
  } catch (error: any) {
    console.error('Leaderboard fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch leaderboard' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId, difficulty, mode, score, timeTaken } = await request.json();

    if (!userId || !difficulty || score === undefined || timeTaken === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const entry = await prisma.leaderboardEntry.create({
      data: {
        user_id: userId,
        difficulty: difficulty as any,
        mode: (mode as any) || 'learning',
        score,
        time_taken: timeTaken,
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            avatar_seed: true,
          },
        },
      },
    });

    return NextResponse.json({ entry }, { status: 200 });
  } catch (error: any) {
    console.error('Leaderboard entry create error:', error);
    return NextResponse.json(
      { error: 'Failed to create leaderboard entry' },
      { status: 500 }
    );
  }
}