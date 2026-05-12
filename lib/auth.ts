// lib/auth.ts
import { db } from './db';
import { sendWelcomeEmail } from './email';

function generateUsername(privyId: string): string {
  const suffix = Math.random().toString(36).substring(2, 8);
  return `anon_${privyId.slice(-6)}_${suffix}`;
}

export async function syncUserWithDatabase(privyUser: {
  id: string;
  wallet?: string;
  email?: string;
  username?: string;
}) {
  const { id: privyId, wallet, email, username: privyUsername } = privyUser;

 
  const existing = await db.user.findUnique({
    where: { privy_id: privyId },
  });

  if (existing) {
    
    return db.user.update({
      where: { privy_id: privyId },
      data: {
        wallet: wallet || undefined,
        email: email || undefined,
        ...(privyUsername && !privyUsername.startsWith('anon_') 
          ? { username: privyUsername } 
          : {}),
        updated_at: new Date(),
      },
    });
  }

 
  let finalUsername = privyUsername || generateUsername(privyId);
  let attempts = 0;

  while (attempts < 5) {
    try {
      const newUser = await db.user.create({
        data: {
          privy_id: privyId,
          wallet: wallet || undefined,
          email: email || undefined,
          username: finalUsername,
          avatar_seed: Math.random().toString(36).substring(7),
        },
      });

      
      if (email) {
        sendWelcomeEmail(email, finalUsername).catch((err) => {
          console.error('Failed to send welcome email:', err);
        });
      }

      console.log(`✅ New user created & welcomed: ${finalUsername}`);
      return newUser;

    } catch (err: any) {
      if (err?.code === 'P2002' && attempts < 4) {
       
        attempts++;
        finalUsername = generateUsername(privyId);
        continue;
      }
      console.error('User creation failed:', err);
      throw err;
    }
  }

  throw new Error('Failed to create user after 5 attempts');
}


export async function getUserByPrivyId(privyId: string) {
  return db.user.findUnique({ where: { privy_id: privyId } });
}

export async function getUserById(userId: string) {
  return db.user.findUnique({ where: { id: userId } });
}