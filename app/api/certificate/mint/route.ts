import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const { userId, difficulty, score, wordsLearned } = await request.json();

    if (!userId || !difficulty || score === undefined || wordsLearned === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const existing = await prisma.certificate.findUnique({
      where: {
        user_id_difficulty: {
          user_id: userId,
          difficulty: difficulty as any,   // Safe cast
        },
      },
    });

    if (existing && existing.minted_at) {
      return NextResponse.json(
        { error: 'Certificate already minted for this difficulty' },
        { status: 400 }
      );
    }

    const certificate = existing
      ? await prisma.certificate.update({
          where: { id: existing.id },
          data: {
            score,
            words_learned: wordsLearned,
          },
        })
      : await prisma.certificate.create({
          data: {
            user_id: userId,
            difficulty: difficulty as any,
            score,
            words_learned: wordsLearned,
          },
        });

    return NextResponse.json({
      certificate,
      ready: true,
      message: 'Certificate created. Ready for minting.'
    });

  } catch (error: any) {
    console.error('Certificate creation error:', error);
    return NextResponse.json(
      { error: 'Failed to create certificate', message: error.message },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId');

    if (!userId) {
      return NextResponse.json({ error: 'Missing userId' }, { status: 400 });
    }

    const certificates = await prisma.certificate.findMany({
      where: { user_id: userId },
      orderBy: { issued_at: 'desc' },
    });

    return NextResponse.json({ certificates });
  } catch (error: any) {
    console.error('Certificate fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch certificates' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { certificateId, txHash, nftTokenId } = await request.json();

    if (!certificateId) {
      return NextResponse.json({ error: 'Missing certificateId' }, { status: 400 });
    }

    const certificate = await prisma.certificate.update({
      where: { id: certificateId },
      data: {
        tx_hash: txHash,
        nft_token_id: nftTokenId,
        minted_at: new Date(),
      },
    });

    return NextResponse.json({ certificate });
  } catch (error: any) {
    console.error('Certificate mint error:', error);
    return NextResponse.json({ error: 'Failed to update certificate' }, { status: 500 });
  }
}