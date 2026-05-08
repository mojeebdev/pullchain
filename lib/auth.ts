import { PrivyClient } from '@privy-io/server-auth';
import { cookies } from 'next/headers';
import { db } from '@/lib/db';

// ── PRIVY SERVER CLIENT ────────────────────────────────
// Single instance — reused across all server-side auth calls

const privy = new PrivyClient(
  process.env.NEXT_PUBLIC_PRIVY_APP_ID!,
  process.env.PRIVY_APP_SECRET!
);

// ── TYPES ──────────────────────────────────────────────

export type AuthUser = {
  id: string;          // internal cuid from users table
  privy_id: string;
  wallet: string | null;
  email: string | null;
  username: string;
  avatar_seed: string;
};

// ── GET CURRENT USER ───────────────────────────────────
// Use in Server Components and API route handlers.
// Returns null if unauthenticated — never throws.

export async function getCurrentUser(): Promise<AuthUser | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('privy-token')?.value;

    if (!token) return null;

    // Verify token with Privy
    const claims = await privy.verifyAuthToken(token);
    if (!claims?.userId) return null;

    // Look up user in DB
    const user = await db.user.findUnique({
      where: { privy_id: claims.userId },
      select: {
        id: true,
        privy_id: true,
        wallet: true,
        email: true,
        username: true,
        avatar_seed: true,
      },
    });

    return user;
  } catch {
    return null;
  }
}

// ── REQUIRE AUTH ───────────────────────────────────────
// Use in API routes that must be authenticated.
// Throws a Response so you can use it directly in route handlers.

export async function requireAuth(): Promise<AuthUser> {
  const user = await getCurrentUser();

  if (!user) {
    throw new Response(
      JSON.stringify({ error: 'Unauthorized' }),
      { status: 401, headers: { 'Content-Type': 'application/json' } }
    );
  }

  return user;
}

// ── GET OR CREATE USER ─────────────────────────────────
// Called after Privy login completes on the client.
// Creates the user row if first login, returns existing if not.

export async function getOrCreateUser(privyId: string, opts?: {
  wallet?: string;
  email?: string;
}): Promise<AuthUser> {
  // Check if already exists
  const existing = await db.user.findUnique({
    where: { privy_id: privyId },
  });

  if (existing) {
    // Update wallet/email if newly connected
    if (opts?.wallet && !existing.wallet) {
      return db.user.update({
        where: { privy_id: privyId },
        data: { wallet: opts.wallet },
      });
    }
    return existing;
  }

  // Generate a temporary username — user updates this in ProfileSetup
  const tempUsername = `anon_${privyId.slice(-6)}`;

  return db.user.create({
    data: {
      privy_id: privyId,
      wallet: opts?.wallet ?? null,
      email: opts?.email ?? null,
      username: tempUsername,
      avatar_seed: privyId, // deterministic from privy id
    },
  });
}

// ── UPDATE USERNAME ────────────────────────────────────
// Called from ProfileSetup component after first login.

export async function updateUsername(
  userId: string,
  username: string
): Promise<{ ok: boolean; error?: string }> {
  // Validate
  if (username.length < 2 || username.length > 30) {
    return { ok: false, error: 'Username must be 2–30 characters.' };
  }
  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    return { ok: false, error: 'Only letters, numbers, and underscores.' };
  }

  // Check uniqueness
  const taken = await db.user.findUnique({ where: { username } });
  if (taken && taken.id !== userId) {
    return { ok: false, error: 'Username already taken.' };
  }

  await db.user.update({
    where: { id: userId },
    data: { username },
  });

  return { ok: true };
}

// ── VERIFY TOKEN (raw) ─────────────────────────────────
// For cases where you need the raw Privy claims —
// e.g. webhook handlers or custom middleware.

export async function verifyPrivyToken(token: string) {
  try {
    return await privy.verifyAuthToken(token);
  } catch {
    return null;
  }
}