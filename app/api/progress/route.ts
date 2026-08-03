import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireAuthenticatedUser } from '@/lib/auth';
import { apiError, badRequest, unauthorized } from '@/lib/api';
import { difficultySchema } from '@/lib/validation';

export async function GET(request: NextRequest) {
  try {
    const authenticated = await requireAuthenticatedUser(request);
    if (!authenticated) return unauthorized();
    const difficulty = request.nextUrl.searchParams.get('difficulty');
    const parsed = difficulty ? difficultySchema.safeParse(difficulty) : null;
    if (difficulty && !parsed?.success) return badRequest();
    const progress = await db.progress.findMany({ where: { user_id: authenticated.user.id, ...(parsed?.success ? { difficulty: parsed.data } : {}) }, orderBy: { created_at: 'desc' } });
    return NextResponse.json({ progress });
  } catch (error) { return apiError(error); }
}

// Progress is derived from authenticated quiz attempts. Direct writes are intentionally disabled.
export async function POST() {
  return NextResponse.json({ error: 'Progress is derived from quiz attempts' }, { status: 405 });
}
