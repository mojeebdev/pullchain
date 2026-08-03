import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireAuthenticatedUser } from '@/lib/auth';
import { apiError, notFound, unauthorized } from '@/lib/api';
import { sessionIdSchema } from '@/lib/validation';

/**
 * GET owned session with quiz attempts for exact resume reconstruction.
 * Intentionally no PATCH — game state is advanced only via /attempt.
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const authenticated = await requireAuthenticatedUser(request);
    if (!authenticated) return unauthorized();

    const parsed = sessionIdSchema.safeParse((await params).id);
    if (!parsed.success) return notFound();

    const session = await db.session.findFirst({
      where: { id: parsed.data, user_id: authenticated.user.id },
      include: { quiz_attempts: { orderBy: { created_at: 'asc' } } },
    });

    return session ? NextResponse.json({ session }) : notFound();
  } catch (error) {
    return apiError(error);
  }
}
