import { NextResponse } from 'next/server'
import { Prisma } from '@prisma/client'
import { db } from '@/lib/db'
import { waitlistSchema } from '@/lib/validations'
import {
  sendWaitlistConfirmation,
  sendWaitlistNotification,
} from '@/lib/email'
import { trackEvent } from '@/lib/analytics'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { success: false, message: 'Invalid request body.' },
      { status: 400 },
    )
  }

  const parsed = waitlistSchema.safeParse(body)
  if (!parsed.success) {
    const first = parsed.error.errors[0]?.message ?? 'Validation failed.'
    return NextResponse.json(
      { success: false, message: first },
      { status: 400 },
    )
  }

  const { email, categories, source, website } = parsed.data

  // Honeypot — silently accept (don't give bots feedback), but don't persist.
  if (website && website.length > 0) {
    return NextResponse.json({ success: true, message: "You're on the list." })
  }

  // Create — rely on unique constraint to detect duplicates.
  let entry
  try {
    entry = await db.waitlistEntry.create({
      data: {
        email,
        categories: categories ?? [],
        source: source ?? 'homepage',
      },
    })
  } catch (err) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === 'P2002'
    ) {
      // Already signed up — treat as success, don't leak the fact.
      return NextResponse.json(
        { success: true, message: "You're already on the list." },
        { status: 200 },
      )
    }
    console.error('[waitlist] db error:', err)
    return NextResponse.json(
      { success: false, message: 'Could not save your signup. Please try again.' },
      { status: 500 },
    )
  }

  // Fire emails and analytics — none of these should block the response path.
  // We send them in parallel and log on failure.
  const tasks: Promise<unknown>[] = [
    sendWaitlistConfirmation(email)
      .then(async () => {
        await db.waitlistEntry
          .update({ where: { id: entry.id }, data: { emailSent: true } })
          .catch(() => null)
      })
      .catch((e) => console.error('[waitlist] confirmation failed:', e)),
    sendWaitlistNotification(entry).catch((e) =>
      console.error('[waitlist] notification failed:', e),
    ),
    trackEvent({
      event: 'form_submit',
      section: source ?? 'homepage',
      metadata: { form: 'waitlist', categories: entry.categories },
    }),
  ]
  // Await with allSettled so email/network hiccups don't reject the route.
  await Promise.allSettled(tasks)

  return NextResponse.json(
    { success: true, message: "You're on the list." },
    { status: 201 },
  )
}
