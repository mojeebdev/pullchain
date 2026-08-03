import { Prisma } from '@prisma/client';
import { db } from './db';
import { sendWelcomeEmail } from './email';
import {
  extractWalletAndEmail,
  fetchPrivyUserProfile,
  getPrivyUser,
  verifyPrivyAccessToken,
} from './privy-server';

function generateUsername(privyId: string): string {
  const suffix = privyId.replace(/[^a-zA-Z0-9]/g, '').slice(-8) || 'user';
  return `anon_${suffix}_${Math.random().toString(36).slice(2, 8)}`;
}

function isUniqueViolation(error: unknown): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002';
}

/**
 * Upsert app user from verified Privy identity.
 * Never throws on wallet uniqueness races — sync must succeed for login.
 */
export async function syncUserWithDatabase(identity: {
  id: string;
  wallet?: string;
  email?: string;
}) {
  const existing = await db.user.findUnique({ where: { privy_id: identity.id } });

  if (existing) {
    if (!identity.wallet && !identity.email) return existing;
    try {
      return await db.user.update({
        where: { id: existing.id },
        data: {
          ...(identity.wallet ? { wallet: identity.wallet } : {}),
          ...(identity.email ? { email: identity.email } : {}),
        },
      });
    } catch (error) {
      if (isUniqueViolation(error)) {
        // Wallet claimed by another user — keep profile, login still works.
        return existing;
      }
      throw error;
    }
  }

  // Create path with retries for username collisions and concurrent sync races.
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const username = generateUsername(identity.id);
    try {
      const user = await db.user.create({
        data: {
          privy_id: identity.id,
          username,
          ...(identity.wallet ? { wallet: identity.wallet } : {}),
          ...(identity.email ? { email: identity.email } : {}),
        },
      });
      if (identity.email) {
        sendWelcomeEmail(identity.email, username).catch(() => undefined);
      }
      return user;
    } catch (error) {
      if (!isUniqueViolation(error)) throw error;

      // Concurrent request may have created this privy_id already.
      const raced = await db.user.findUnique({ where: { privy_id: identity.id } });
      if (raced) return raced;

      // Wallet uniqueness only — retry without wallet.
      if (identity.wallet) {
        try {
          const user = await db.user.create({
            data: {
              privy_id: identity.id,
              username: generateUsername(identity.id),
              ...(identity.email ? { email: identity.email } : {}),
            },
          });
          if (identity.email) {
            sendWelcomeEmail(identity.email, user.username).catch(() => undefined);
          }
          return user;
        } catch (inner) {
          if (!isUniqueViolation(inner)) throw inner;
          const again = await db.user.findUnique({ where: { privy_id: identity.id } });
          if (again) return again;
        }
      }
      // Username collision — loop and try a new username.
    }
  }

  // Last resort: return if row exists, else fail closed.
  const fallback = await db.user.findUnique({ where: { privy_id: identity.id } });
  if (fallback) return fallback;
  throw new Error('Unable to create user');
}

export async function requireAuthenticatedUser(request: Request) {
  const privyUser = await getPrivyUser(request);
  if (!privyUser) return null;
  const user = await db.user.findUnique({ where: { privy_id: privyUser.id } });
  return user ? { user, privyId: privyUser.id } : null;
}

/**
 * Trusted identity for /api/auth/sync.
 * 1) Verify access token → DID
 * 2) Optionally enrich from Privy REST by DID (app secret)
 * Never trusts browser body fields for identity.
 */
export async function verifiedPrivyIdentity(request: Request) {
  const token = request.headers.get('authorization')?.match(/^Bearer\s+(.+)$/i)?.[1];
  const verified = await verifyPrivyAccessToken(token);
  if (!verified) return null;

  try {
    const profile = await fetchPrivyUserProfile(verified.id);
    if (!profile?.id || profile.id !== verified.id) {
      // Verified DID is enough for account creation.
      return { id: verified.id };
    }
    const { wallet, email } = extractWalletAndEmail(profile.linked_accounts);
    return { id: profile.id, wallet, email };
  } catch {
    // Profile enrichment failed (missing secret, network) — still sync DID-only.
    return { id: verified.id };
  }
}
