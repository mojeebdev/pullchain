import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getPrivyUser } from '@/lib/privy-server';

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const privyUser = await getPrivyUser(req);
    if (!privyUser) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { topic_id, difficulty, answers, score, passed, time_taken } = await req.json();

    const user = await prisma.user.findUnique({ where: { privy_id: privyUser.id } });
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    const [attempt] = await prisma.$transaction([
      prisma.quizAttempt.create({
        data: {
          session_id: id,
          topic_id,
          answers,
          score,
          passed,
          time_taken,
        },
      }),
      prisma.progress.upsert({
        where: { user_id_topic_id_difficulty: { user_id: user.id, topic_id, difficulty } },
        create: {
          user_id:      user.id,
          topic_id,
          difficulty,
          quiz_score:   score,
          attempts:     1,
          status:       passed ? 'passed' : 'learned',
          completed_at: passed ? new Date() : null,
        },
        update: {
          quiz_score:   score,
          attempts:     { increment: 1 },
          status:       passed ? 'passed' : 'learned',
          completed_at: passed ? new Date() : undefined,
          updated_at:   new Date(),
        },
      }),
    ]);

    return NextResponse.json({ attempt });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}