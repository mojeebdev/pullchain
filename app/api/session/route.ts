import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireAuthenticatedUser } from '@/lib/auth';
import { apiError, badRequest, unauthorized } from '@/lib/api';
import { sessionCreateSchema } from '@/lib/validation';
import { generateSessionSeed } from '@/lib/seeded-random';
import { pickTopicIds } from '@/lib/session-topics';
import { hasOnChainEasyCertificate } from '@/lib/chain';

export async function POST(request: NextRequest) {
  try {
    const authenticated = await requireAuthenticatedUser(request);
    if (!authenticated) return unauthorized();

    const parsed = sessionCreateSchema.safeParse(await request.json());
    if (!parsed.success) return badRequest();
    const { difficulty, mode, restart } = parsed.data;

    if (mode === 'elite') {
      const easyCert = await db.certificate.findUnique({
        where: {
          user_id_difficulty: {
            user_id: authenticated.user.id,
            difficulty: 'easy',
          },
        },
      });
      const dbOk = Boolean(easyCert?.minted_at);
      let chainOk = false;
      if (authenticated.user.wallet) {
        try {
          chainOk = await hasOnChainEasyCertificate(authenticated.user.wallet);
        } catch {
          chainOk = false;
        }
      }
      // Prefer on-chain proof when wallet is present; fall back to recorded mint.
      if (!(chainOk || dbOk)) {
        return NextResponse.json({ error: 'Easy certificate required' }, { status: 403 });
      }
    }

    const existing = await db.session.findFirst({
      where: {
        user_id: authenticated.user.id,
        difficulty,
        mode,
        status: 'active',
      },
      orderBy: { started_at: 'desc' },
      include: { quiz_attempts: { orderBy: { created_at: 'asc' } } },
    });

    if (existing && !restart) {
      // Backfill empty topic order for sessions created before seed migration.
      if (!existing.seed || existing.topic_ids.length === 0) {
        const seed = existing.seed || generateSessionSeed();
        const topic_ids =
          existing.topic_ids.length > 0
            ? existing.topic_ids
            : pickTopicIds(mode, difficulty, seed);
        const updated = await db.session.update({
          where: { id: existing.id },
          data: { seed, topic_ids },
          include: { quiz_attempts: { orderBy: { created_at: 'asc' } } },
        });
        return NextResponse.json({ session: updated, resumed: true });
      }
      return NextResponse.json({ session: existing, resumed: true });
    }

    if (existing) {
      await db.session.update({
        where: { id: existing.id },
        data: { status: 'failed', ended_at: new Date() },
      });
    }

    const seed = generateSessionSeed();
    const topic_ids = pickTopicIds(mode, difficulty, seed);
    const session = await db.session.create({
      data: {
        user_id: authenticated.user.id,
        difficulty,
        mode,
        seed,
        topic_ids,
      },
      include: { quiz_attempts: { orderBy: { created_at: 'asc' } } },
    });

    return NextResponse.json({ session, resumed: false });
  } catch (error) {
    return apiError(error);
  }
}
