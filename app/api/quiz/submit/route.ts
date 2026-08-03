import { NextResponse } from 'next/server';

// Quiz attempts are accepted only through /api/session/[id]/attempt, where ownership is enforced.
export async function POST() {
  return NextResponse.json({ error: 'Use the authenticated session attempt endpoint' }, { status: 410 });
}
