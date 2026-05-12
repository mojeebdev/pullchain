import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getPrivyUser } from '@/lib/privy-server';

export async function GET(req: NextRequest) {
  try {
    const privyUser = await getPrivyUser(req);
    if (!privyUser) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const user = await prisma.user.findUnique({ where: { privy_id: privyUser.id } });
    if (!user) return NextResponse.json({ session: null });

    const session = await prisma.session.findFirst({
      where: { user_id: user.id, status: 'active' },
      orderBy: { started_at: 'desc' },
    });

    return NextResponse.json({ session });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ session: null });
  }
}