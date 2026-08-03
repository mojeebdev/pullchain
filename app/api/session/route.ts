import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireAuthenticatedUser } from '@/lib/auth';
import { apiError, badRequest, unauthorized } from '@/lib/api';
import { sessionCreateSchema } from '@/lib/validation';

export async function POST(request: NextRequest) {
  try {
    const authenticated = await requireAuthenticatedUser(request);
    if (!authenticated) return unauthorized();
    const parsed = sessionCreateSchema.safeParse(await request.json());
    if (!parsed.success) return badRequest();
    const { difficulty, mode, restart } = parsed.data;
    if (mode === 'elite') {
      const easyCert = await db.certificate.findUnique({ where: { user_id_difficulty: { user_id: authenticated.user.id, difficulty: 'easy' } } });
      if (!easyCert?.minted_at) return NextResponse.json({ error: 'Easy certificate required' }, { status: 403 });
    }
    const existing = await db.session.findFirst({ where: { user_id: authenticated.user.id, difficulty, mode, status: 'active' }, orderBy: { started_at: 'desc' } });
    if (existing && !restart) return NextResponse.json({ session: existing, resumed: true });
    if (existing) await db.session.update({ where: { id: existing.id }, data: { status: 'failed', ended_at: new Date() } });
    const session = await db.session.create({ data: { user_id: authenticated.user.id, difficulty, mode } });
    return NextResponse.json({ session, resumed: false });
  } catch (error) { return apiError(error); }
}
