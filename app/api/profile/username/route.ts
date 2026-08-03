import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireAuthenticatedUser } from '@/lib/auth';
import { apiError, badRequest, unauthorized } from '@/lib/api';
import { reservedUsernameSchema } from '@/lib/validation';
import { Prisma } from '@prisma/client';

export async function PATCH(request: NextRequest) {
  try {
    const authenticated = await requireAuthenticatedUser(request);
    if (!authenticated) return unauthorized();
    const body: unknown = await request.json();
    const parsed = reservedUsernameSchema.safeParse((body as { username?: unknown }).username);
    if (!parsed.success) return badRequest('Invalid or reserved username');
    const user = await db.user.update({ where: { id: authenticated.user.id }, data: { username: parsed.data } });
    return NextResponse.json({ user });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') return NextResponse.json({ error: 'Username is already taken' }, { status: 409 });
    return apiError(error);
  }
}
