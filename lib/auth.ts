import { Prisma } from '@prisma/client';
import { db } from './db';
import { sendWelcomeEmail } from './email';
import { getPrivyUser } from './privy-server';
import { PrivyClient } from '@privy-io/node';

function generateUsername(privyId: string): string {
  return `anon_${privyId.slice(-6)}_${Math.random().toString(36).slice(2, 8)}`;
}

export async function syncUserWithDatabase(identity: { id: string; wallet?: string; email?: string }) {
  const existing = await db.user.findUnique({ where: { privy_id: identity.id } });
  if (existing) return db.user.update({
    where: { id: existing.id },
    data: { wallet: identity.wallet || undefined, email: identity.email || undefined },
  });

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const username = generateUsername(identity.id);
    try {
      const user = await db.user.create({ data: { privy_id: identity.id, wallet: identity.wallet, email: identity.email, username } });
      if (identity.email) sendWelcomeEmail(identity.email, username).catch(() => undefined);
      return user;
    } catch (error) {
      if (!(error instanceof Prisma.PrismaClientKnownRequestError) || error.code !== 'P2002' || attempt === 4) throw error;
    }
  }
  throw new Error('Unable to create user');
}

export async function requireAuthenticatedUser(request: Request) {
  const privyUser = await getPrivyUser(request);
  if (!privyUser) return null;
  const user = await db.user.findUnique({ where: { privy_id: privyUser.id } });
  return user ? { user, privyId: privyUser.id } : null;
}

export async function verifiedPrivyIdentity(request: Request) {
  const token = request.headers.get('authorization')?.match(/^Bearer\s+(.+)$/i)?.[1];
  const verified = await getPrivyUser(request);
  if (!token || !verified) return null;
  const client = new PrivyClient({ appId: process.env.NEXT_PUBLIC_PRIVY_APP_ID ?? '', appSecret: process.env.PRIVY_APP_SECRET ?? '' });
  const raw = await client.users().get({ id_token: token }) as unknown as { id: string; linked_accounts?: Array<{ type?: string; address?: string; email?: string }> };
  if (raw.id !== verified.id) return null;
  const accounts = raw.linked_accounts ?? [];
  return {
    id: raw.id,
    wallet: accounts.find((account) => account.type === 'wallet')?.address,
    email: accounts.find((account) => account.type === 'email')?.email,
  };
}
