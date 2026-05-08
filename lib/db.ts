import { PrismaClient } from '@prisma/client';

// ── PRISMA SINGLETON ───────────────────────────────────
// Prevents multiple PrismaClient instances in development
// due to Next.js hot reloading creating new module instances.
// In production a single instance is created and reused.

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === 'development'
        ? ['query', 'error', 'warn']
        : ['error'],
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = db;
}