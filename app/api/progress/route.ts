import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId');
    const difficulty = request.nextUrl.searchParams.get('difficulty');

    if (!userId) {
      return NextResponse.json(
        { error: 'Missing userId' },
        { status: 400 }
      );
    }

    const where: any = { user_id: userId };
    if (difficulty) {
      where.difficulty = difficulty;
    }

    const progress = await prisma.progress.findMany({
      where,
      orderBy: { created_at: 'desc' },
    });

    return NextResponse.json({ progress }, { status: 200 });
  } catch (error: any) {
    console.error('Progress fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch progress' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId, difficulty, topicId, status, quizScore, attempts } =
      await request.json();

    if (!userId || !difficulty || !topicId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const progress = await prisma.progress.upsert({
      where: {
        user_id_topic_id_difficulty: {
          user_id: userId,
          topic_id: topicId,
          difficulty: difficulty as any,
        },
      },
      update: {
        status: status as any,
        quiz_score: quizScore !== undefined ? quizScore : undefined,
        attempts: attempts !== undefined ? attempts : undefined,
        completed_at: status === 'passed' ? new Date() : undefined,
      },
      create: {
        user_id: userId,
        topic_id: topicId,
        difficulty: difficulty as any,
        status: (status as any) || 'locked',
        quiz_score: quizScore,
        attempts: attempts || 0,
      },
    });

    return NextResponse.json({ progress }, { status: 200 });
  } catch (error: any) {
    console.error('Progress update error:', error);
    return NextResponse.json(
      { error: 'Failed to update progress' },
      { status: 500 }
    );
  }
}