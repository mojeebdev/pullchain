import { prisma } from './prisma';

export async function syncUserWithDatabase(privyUser: {
  id: string;
  wallet?: string;
  email?: string;
  username?: string;
}) {
  const { id: privyId, wallet, email, username } = privyUser;

  const user = await prisma.user.upsert({
    where: { privy_id: privyId },
    update: {
      wallet: wallet || undefined,
      email: email || undefined,
      username: username || undefined,
      updated_at: new Date(),
    },
    create: {
      privy_id: privyId,
      wallet: wallet || undefined,
      email: email || undefined,
      username: username || privyId.slice(0, 8),
      avatar_seed: Math.random().toString(36).substring(7),
    },
  });

  return user;
}

export async function getUserByPrivyId(privyId: string) {
  return prisma.user.findUnique({
    where: { privy_id: privyId },
  });
}

export async function getUserById(userId: string) {
  return prisma.user.findUnique({
    where: { id: userId },
  });
}
