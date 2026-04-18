import { db } from './db'
import type { Prisma } from '@prisma/client'

/**
 * Privacy-first server-side event tracking.
 * No PII, no cookies, no IPs — the server just records that *something* happened.
 * Fails silently: analytics must never block a user request.
 */
export async function trackEvent(input: {
  event: string
  section?: string | null
  metadata?: Prisma.InputJsonValue | null
}) {
  try {
    await db.pageEvent.create({
      data: {
        event: input.event,
        section: input.section ?? null,
        metadata: input.metadata ?? undefined,
      },
    })
  } catch (err) {
    // Intentionally swallow: analytics failures are never user-visible.
    if (process.env.NODE_ENV === 'development') {
      console.error('[analytics] track failed:', err)
    }
  }
}
