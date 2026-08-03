import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireAuthenticatedUser } from '@/lib/auth';
import { apiError, unauthorized } from '@/lib/api';
import { difficultySchema, gameModeSchema } from '@/lib/validation';

export async function GET(request: NextRequest) {
  try {
    const authenticated = await requireAuthenticatedUser(request);
    if (!authenticated) return unauthorized();

    const difficultyParam = request.nextUrl.searchParams.get('difficulty');
    const modeParam = request.nextUrl.searchParams.get('mode') ?? 'learning';
    const difficulty = difficultyParam
      ? difficultySchema.safeParse(difficultyParam)
      : null;
    const mode = gameModeSchema.safeParse(modeParam);
    if ((difficultyParam && !difficulty?.success) || !mode.success) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    const session = await db.session.findFirst({
      where: {
        user_id: authenticated.user.id,
        status: 'active',
        ...(difficulty?.success ? { difficulty: difficulty.data } : {}),
        mode: mode.data,
      },
      orderBy: { started_at: 'desc' },
      include: { quiz_attempts: { orderBy: { created_at: 'asc' } } },
    });

    return NextResponse.json({ session });
  } catch (error) {
    return apiError(error);
  }
}
