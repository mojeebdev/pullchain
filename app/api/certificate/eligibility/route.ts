import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireAuthenticatedUser } from '@/lib/auth';
import { apiError, badRequest, unauthorized } from '@/lib/api';
import { difficultySchema } from '@/lib/validation';
import { certificateThreshold } from '@/lib/game-config';

export async function GET(request: NextRequest) {
  try {
    const authenticated = await requireAuthenticatedUser(request);
    if (!authenticated) return unauthorized();
    const difficulty = difficultySchema.safeParse(request.nextUrl.searchParams.get('difficulty'));
    if (!difficulty.success) return badRequest();
    const existing = await db.certificate.findUnique({ where: { user_id_difficulty: { user_id: authenticated.user.id, difficulty: difficulty.data } } });
    const session = await db.session.findFirst({ where: { user_id: authenticated.user.id, difficulty: difficulty.data, mode: 'learning', status: 'completed' }, orderBy: { ended_at: 'desc' } });
    const blocksCompleted = session?.words_seen.length ?? 0;
    return NextResponse.json({ eligible: Boolean(session && blocksCompleted >= certificateThreshold(difficulty.data) && !existing?.minted_at), alreadyMinted: Boolean(existing?.minted_at), difficulty: difficulty.data, score: session?.score ?? 0, blocksCompleted, threshold: certificateThreshold(difficulty.data), sessionId: session?.id ?? null });
  } catch (error) { return apiError(error); }
}
