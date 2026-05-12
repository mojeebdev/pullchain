import { db } from './db';

function generateUsername(privyId: string): string {
  const suffix = Math.random().toString(36).substring(2, 7);
  return `anon_${privyId.slice(-4)}_${suffix}`;
}

export async function syncUserWithDatabase(privyUser: {
  id: string;
  wallet?: string;
  email?: string;
  username?: string;
}) {
  const { id: privyId, wallet, email, username } = privyUser;

  // Check if user already exists
  const existing = await db.user.findUnique({
    where: { privy_id: privyId },
  });

  if (existing) {
    return db.user.update({
      where: { privy_id: privyId },
      data: {
        wallet: wallet || undefined,
        email: email || undefined,
        
        ...(username && !username.startsWith('anon_') ? { username } : {}),
        updated_at: new Date(),
      },
    });
  }

  // New user — generate unique username with retries
  let attempts = 0;
  while (attempts < 5) {
    try {
      return await db.user.create({
        data: {
          privy_id: privyId,
          wallet: wallet || undefined,
          email: email || undefined,
          username: username || generateUsername(privyId),
          avatar_seed: Math.random().toString(36).substring(7),
        },
      });
    } catch (err: any) {
      if (err?.code === 'P2002' && attempts < 4) {
        attempts++;
        continue;
      }
      throw err;
    }
  }

  throw new Error('Failed to create user after 5 attempts');
}

export async function getUserByPrivyId(privyId: string) {
  return db.user.findUnique({
    where: { privy_id: privyId },
  });
}

export async function getUserById(userId: string) {
  return db.user.findUnique({
    where: { id: userId },
  });
}
