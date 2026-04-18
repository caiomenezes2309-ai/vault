import { NextResponse } from 'next/server'
import { analyticsSchema } from '@/lib/validations'
import { trackEvent } from '@/lib/analytics'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/**
 * Privacy-first analytics endpoint.
 * No PII, no cookies, no IP logging. Always returns 200 — the client
 * never knows if tracking failed, so a DB blip can't break the UI.
 */
export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: true })
  }

  const parsed = analyticsSchema.safeParse(body)
  if (!parsed.success) {
    // Don't leak validation details — just swallow.
    return NextResponse.json({ ok: true })
  }

  // Fire-and-forget — don't await, don't throw.
  trackEvent({
    event: parsed.data.event,
    section: parsed.data.section,
    metadata: parsed.data.metadata as Parameters<typeof trackEvent>[0]['metadata'],
  }).catch(() => null)

  return NextResponse.json({ ok: true })
}
