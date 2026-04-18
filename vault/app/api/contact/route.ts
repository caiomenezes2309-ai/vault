import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { contactSchema } from '@/lib/validations'
import {
  sendContactNotification,
  sendContactAutoReply,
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

  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) {
    const first = parsed.error.errors[0]?.message ?? 'Validation failed.'
    return NextResponse.json(
      { success: false, message: first },
      { status: 400 },
    )
  }

  const { name, email, company, type, message, website } = parsed.data

  // Honeypot — silently drop.
  if (website && website.length > 0) {
    return NextResponse.json({ success: true })
  }

  // Persist.
  let submission
  try {
    submission = await db.contactSubmission.create({
      data: {
        name,
        email,
        company: company || null,
        type,
        message,
      },
    })
  } catch (err) {
    console.error('[contact] db error:', err)
    return NextResponse.json(
      { success: false, message: 'Could not save your message. Please try again.' },
      { status: 500 },
    )
  }

  await Promise.allSettled([
    sendContactNotification(submission).catch((e) =>
      console.error('[contact] team notification failed:', e),
    ),
    sendContactAutoReply(submission).catch((e) =>
      console.error('[contact] auto-reply failed:', e),
    ),
    trackEvent({
      event: 'form_submit',
      section: 'contact',
      metadata: { form: 'contact', type },
    }),
  ])

  return NextResponse.json(
    { success: true, message: "We'll be in touch." },
    { status: 201 },
  )
}
