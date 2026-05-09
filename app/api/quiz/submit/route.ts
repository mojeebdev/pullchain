import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const { sessionId, topicId, answers, score, timeTaken } =
      await request.json();

    if (!sessionId || !topicId || answers === undefined || score === undefined || !timeTaken) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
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

    const session = await prisma.session.findUnique({
      where: { id: sessionId },
    });

    if (!session) {
      return NextResponse.json(
        { error: 'Session not found' },
        { status: 404 }
      );
    }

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

    return NextResponse.json(
      { quizAttempt, session: updatedSession },
      { status: 200 }
    );
  } catch (error) {
    console.error('Quiz submit error:', error);
    return NextResponse.json(
      { error: 'Failed to submit quiz' },
      { status: 500 }
    );
  }
}
