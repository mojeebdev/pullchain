import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getPrivyUser } from '@/lib/privy-server';

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const privyUser = await getPrivyUser(req);
    if (!privyUser) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json();
    const { lives, stability, score, words_seen, status, ended_at } = body;

    const session = await prisma.session.update({
      where: { id },
      data: {
        ...(lives      !== undefined && { lives }),
        ...(stability  !== undefined && { stability }),
        ...(score      !== undefined && { score }),
        ...(words_seen !== undefined && { words_seen }),
        ...(status     !== undefined && { status }),
        ...(ended_at   !== undefined && { ended_at: new Date(ended_at) }),
      },
    });

    return NextResponse.json({ session });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}