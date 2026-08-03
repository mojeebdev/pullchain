import { NextRequest, NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';
import { db } from '@/lib/db';
import { requireAuthenticatedUser } from '@/lib/auth';
import { apiError, badRequest, unauthorized } from '@/lib/api';
import { difficultySchema, transactionHashSchema } from '@/lib/validation';
import { certificateThreshold } from '@/lib/game-config';
import { verifyMintTransaction } from '@/lib/chain';

export async function GET(request: NextRequest) {
  try {
    const authenticated = await requireAuthenticatedUser(request);
    if (!authenticated) return unauthorized();
    const certificates = await db.certificate.findMany({
      where: { user_id: authenticated.user.id },
      orderBy: { issued_at: 'desc' },
    });
    return NextResponse.json({ certificates });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const authenticated = await requireAuthenticatedUser(request);
    if (!authenticated) return unauthorized();
    const body = (await request.json()) as { difficulty?: unknown; txHash?: unknown };
    const difficulty = difficultySchema.safeParse(body.difficulty);
    const txHash = transactionHashSchema.safeParse(body.txHash);
    if (!difficulty.success || !txHash.success) return badRequest();
    if (!authenticated.user.wallet) return badRequest('A verified wallet is required');

    // Only learning-mode completed sessions can qualify for certificates.
    const qualifying = await db.session.findFirst({
      where: {
        user_id: authenticated.user.id,
        difficulty: difficulty.data,
        mode: 'learning',
        status: 'completed',
      },
      orderBy: { ended_at: 'desc' },
    });
    if (!qualifying || qualifying.words_seen.length < certificateThreshold(difficulty.data)) {
      return NextResponse.json({ error: 'Certificate requirements are not met' }, { status: 403 });
    }

    const duplicate = await db.certificate.findFirst({ where: { tx_hash: txHash.data } });
    if (duplicate) {
      return NextResponse.json({ error: 'Transaction has already been recorded' }, { status: 409 });
    }

    const existing = await db.certificate.findUnique({
      where: {
        user_id_difficulty: {
          user_id: authenticated.user.id,
          difficulty: difficulty.data,
        },
      },
    });
    if (existing?.minted_at) {
      return NextResponse.json({ error: 'Certificate already minted' }, { status: 409 });
    }

    const tokenId = await verifyMintTransaction(
      txHash.data as `0x${string}`,
      authenticated.user.wallet,
      difficulty.data,
    );

    const certificate = existing
      ? await db.certificate.update({
          where: { id: existing.id },
          data: {
            score: qualifying.score,
            words_learned: qualifying.words_seen.length,
            tx_hash: txHash.data,
            nft_token_id: tokenId,
            minted_at: new Date(),
          },
        })
      : await db.certificate.create({
          data: {
            user_id: authenticated.user.id,
            difficulty: difficulty.data,
            score: qualifying.score,
            words_learned: qualifying.words_seen.length,
            tx_hash: txHash.data,
            nft_token_id: tokenId,
            minted_at: new Date(),
          },
        });

    return NextResponse.json({ certificate });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      return NextResponse.json({ error: 'Certificate or transaction already recorded' }, { status: 409 });
    }
    return apiError(error);
  }
}
