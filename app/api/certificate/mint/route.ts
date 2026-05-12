import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getPrivyUser } from '@/lib/privy-server';

export async function POST(request: NextRequest) {
  try {
    const privyUser = await getPrivyUser(request);
    if (!privyUser) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { difficulty, score, wordsLearned, txHash, nftTokenId } = await request.json();

    if (!difficulty || score === undefined || wordsLearned === undefined) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { privy_id: privyUser.id } });
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    const existing = await prisma.certificate.findUnique({
      where: { user_id_difficulty: { user_id: user.id, difficulty: difficulty as any } },
    });

    if (existing?.minted_at) {
      return NextResponse.json({ error: 'Certificate already minted for this difficulty' }, { status: 400 });
    }

    const certificate = existing
      ? await prisma.certificate.update({
          where: { id: existing.id },
          data: {
            score,
            words_learned: wordsLearned,
            tx_hash:       txHash ?? existing.tx_hash,
            nft_token_id:  nftTokenId ?? existing.nft_token_id,
            minted_at:     txHash ? new Date() : existing.minted_at,
          },
        })
      : await prisma.certificate.create({
          data: {
            user_id:      user.id,
            difficulty:   difficulty as any,
            score,
            words_learned: wordsLearned,
            tx_hash:       txHash ?? null,
            nft_token_id:  nftTokenId ?? null,
            minted_at:     txHash ? new Date() : null,
          },
        });

    return NextResponse.json({ certificate });
  } catch (error: any) {
    console.error('Certificate error:', error);
    return NextResponse.json({ error: 'Failed to save certificate', message: error.message }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const privyUser = await getPrivyUser(request);
    if (!privyUser) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const user = await prisma.user.findUnique({ where: { privy_id: privyUser.id } });
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    const certificates = await prisma.certificate.findMany({
      where: { user_id: user.id },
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
    const privyUser = await getPrivyUser(request);
    if (!privyUser) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { certificateId, txHash, nftTokenId } = await request.json();
    if (!certificateId) return NextResponse.json({ error: 'Missing certificateId' }, { status: 400 });

    const certificate = await prisma.certificate.update({
      where: { id: certificateId },
      data: { tx_hash: txHash, nft_token_id: nftTokenId, minted_at: new Date() },
    });

    return NextResponse.json({ certificate });
  } catch (error: any) {
    console.error('Certificate mint error:', error);
    return NextResponse.json({ error: 'Failed to update certificate' }, { status: 500 });
  }
}