import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getPrivyUser } from '@/lib/privy-server';

export async function POST(req: NextRequest) {
  try {
    const privyUser = await getPrivyUser(req);
    if (!privyUser) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { difficulty } = await req.json();

    const user = await prisma.user.findUnique({ where: { privy_id: privyUser.id } });
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    const existing = await prisma.session.findFirst({
      where: { user_id: user.id, difficulty, status: 'active' },
      orderBy: { started_at: 'desc' },
    });

    if (existing) return NextResponse.json({ session: existing, resumed: true });

    const session = await prisma.session.create({
      data: { user_id: user.id, difficulty },
    });

    return NextResponse.json({ session, resumed: false });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}