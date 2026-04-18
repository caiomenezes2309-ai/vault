import { PrismaClient } from '@prisma/client'

// Prevent multiple Prisma instances in development hot-reload.
// Attach to globalThis so Next.js module re-evaluations share one client.

declare global {
  // eslint-disable-next-line no-var
  var __vaultPrisma: PrismaClient | undefined
}

export const db =
  globalThis.__vaultPrisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  })

if (process.env.NODE_ENV !== 'production') {
  globalThis.__vaultPrisma = db
}
