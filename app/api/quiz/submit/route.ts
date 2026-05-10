import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { PrivyClient } from '@privy-io/node';

const privy = new PrivyClient({
  appId: process.env.NEXT_PUBLIC_PRIVY_APP_ID!,
  appSecret: process.env.PRIVY_APP_SECRET!,
});

export async function POST(request: NextRequest) {
  try {
    const { sessionId, topicId, answers, score, timeTaken } = await request.json();

    if (!sessionId || !topicId || answers === undefined || score === undefined || timeTaken === undefined) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Get Bearer Token
    const authHeader = request.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.split(' ')[1];

    // Correct way to verify Privy token
    const user = await privy.users().get({ id_token: token });
    const userId = user.id;

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Verify session belongs to this user
    const session = await prisma.session.findUnique({
      where: { id: sessionId },
      select: { 
        user_id: true, 
        lives: true, 
        stability: true, 
        score: true, 
        streak: true, 
        best_streak: true, 
        words_seen: true 
      }
    });

    if (!session || session.user_id !== userId) {
      return NextResponse.json({ error: 'Session not found or unauthorized' }, { status: 403 });
    }

    const passed = score >= 4;

    const quizAttempt = await prisma.quizAttempt.create({
      data: {
        session_id: sessionId,
        topic_id: topicId,
        answers,
        score,
        passed,
        time_taken: timeTaken,
      },
    });

    const updateData: any = {
      words_seen: [...(session.words_seen || []), topicId],
    };

    if (!passed) {
      updateData.lives = Math.max(0, session.lives - 1);
      updateData.stability = Math.max(0, session.stability - 20);
      if (updateData.lives === 0) {
        updateData.status = 'failed';
        updateData.ended_at = new Date();
      }
    } else {
      updateData.score = session.score + score;
      updateData.streak = session.streak + 1;
      updateData.best_streak = Math.max(session.best_streak, updateData.streak);
    }

    const updatedSession = await prisma.session.update({
      where: { id: sessionId },
      data: updateData,
    });

    return NextResponse.json({ 
      quizAttempt, 
      session: updatedSession 
    }, { status: 200 });

  } catch (error: any) {
    console.error('Quiz submit error:', error);
    return NextResponse.json({ 
      error: 'Failed to submit quiz',
      message: error.message 
    }, { status: 500 });
  }
}