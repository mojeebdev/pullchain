import { NextRequest, NextResponse } from 'next/server';
import { syncUserWithDatabase, verifiedPrivyIdentity } from '@/lib/auth';
import { apiError, unauthorized } from '@/lib/api';

// Identity is derived exclusively from the verified Privy access token.
export async function POST(request: NextRequest) {
  try {
    const identity = await verifiedPrivyIdentity(request);
    if (!identity) return unauthorized();
    const user = await syncUserWithDatabase(identity);
    return NextResponse.json({ user });
  } catch (error) {
    return apiError(error);
  }
}
