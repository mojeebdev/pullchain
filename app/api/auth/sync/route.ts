import { NextRequest, NextResponse } from 'next/server';
import { syncUserWithDatabase, verifiedPrivyIdentity } from '@/lib/auth';
import { apiError, unauthorized } from '@/lib/api';

/**
 * POST /api/auth/sync
 * Bearer: Privy *access* token (from getAccessToken).
 * Creates or updates the local user row. Never trusts body identity fields.
 */
export async function POST(request: NextRequest) {
  try {
    const identity = await verifiedPrivyIdentity(request);
    if (!identity) return unauthorized();

    const user = await syncUserWithDatabase(identity);

    return NextResponse.json({
      user: {
        id: user.id,
        privy_id: user.privy_id,
        wallet: user.wallet,
        email: user.email,
        username: user.username,
        avatar_seed: user.avatar_seed,
      },
    });
  } catch (error) {
    return apiError(error);
  }
}
