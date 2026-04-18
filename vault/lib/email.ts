import { Resend } from 'resend'
import type { WaitlistEntry, ContactSubmission } from '@prisma/client'

// Lazy-init so build-time env checks don't blow up when RESEND_API_KEY is missing.
let _resend: Resend | null = null
function client(): Resend {
  if (!_resend) {
    const key = process.env.RESEND_API_KEY
    if (!key) throw new Error('RESEND_API_KEY is not set')
    _resend = new Resend(key)
  }
  return _resend
}

const FROM = process.env.EMAIL_FROM ?? 'vault@vaultcollection.ai'
const NOTIFY = process.env.EMAIL_TO_NOTIFY ?? 'team@vaultcollection.ai'

// ─── Shared email shell ───────────────────────────────────────────────────
// Dark forest background, gold accent, system serif stack, no images.
function shell(inner: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Vault</title>
</head>
<body style="margin:0;padding:0;background:#1A2B1F;font-family:Georgia,'Times New Roman',serif;color:#FDFCF8;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#1A2B1F;padding:48px 16px;">
    <tr><td align="center">
      <table role="presentation" width="560" cellspacing="0" cellpadding="0" border="0" style="max-width:560px;width:100%;background:#1A2B1F;border:1px solid rgba(201,168,76,0.18);">
        <tr><td style="padding:40px 44px 8px 44px;">
          <div style="font-family:ui-sans-serif,system-ui,sans-serif;font-size:10px;letter-spacing:0.5em;color:#C9A84C;text-transform:uppercase;">VAULT</div>
        </td></tr>
        <tr><td style="padding:0 44px 40px 44px;">${inner}</td></tr>
        <tr><td style="padding:24px 44px 36px 44px;border-top:1px solid rgba(201,168,76,0.15);">
          <div style="font-family:ui-sans-serif,system-ui,sans-serif;font-size:10px;letter-spacing:0.2em;color:#7A9E82;text-transform:uppercase;line-height:1.8;">
            Collection Intelligence Platform<br/>
            hello@vaultcollection.ai
          </div>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}

const h1 = (t: string) =>
  `<h1 style="font-family:Georgia,'Times New Roman',serif;font-weight:300;font-size:34px;line-height:1.1;margin:24px 0 20px 0;color:#FDFCF8;letter-spacing:-0.01em;">${t}</h1>`
const p = (t: string) =>
  `<p style="font-family:Georgia,'Times New Roman',serif;font-size:16px;line-height:1.75;margin:0 0 16px 0;color:rgba(253,252,248,0.82);">${t}</p>`
const sig = () =>
  `<p style="font-family:Georgia,'Times New Roman',serif;font-size:15px;font-style:italic;margin:28px 0 0 0;color:#C9A84C;">— The Vault Team</p>`

function escapeHtml(s: string | null | undefined): string {
  if (!s) return ''
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

// ─── 1. Waitlist confirmation (to user) ───────────────────────────────────
export async function sendWaitlistConfirmation(email: string) {
  const html = shell(
    h1("You're on the Vault list.") +
    p('Thank you for your interest in Vault. We are building the intelligence layer for luxury collections — the platform that tells collectors what their watches, jewellery, handbags, and antiques are worth today, not when they bought them.') +
    p('You will be among the first to know when we open the product. Expect a short note from us, not a drip campaign.') +
    sig()
  )
  return client().emails.send({
    from: FROM,
    to: email,
    subject: "You're on the Vault list.",
    html,
  })
}

// ─── 2. Waitlist notification (to team) ───────────────────────────────────
export async function sendWaitlistNotification(entry: WaitlistEntry) {
  const text = [
    'New waitlist signup',
    '',
    `Email:      ${entry.email}`,
    `Source:     ${entry.source}`,
    `Categories: ${entry.categories.length ? entry.categories.join(', ') : '(none selected)'}`,
    `Time:       ${entry.createdAt.toISOString()}`,
    `ID:         ${entry.id}`,
  ].join('\n')
  return client().emails.send({
    from: FROM,
    to: NOTIFY,
    subject: `Waitlist: ${entry.email}`,
    text,
  })
}

// ─── 3. Contact notification (to team) ────────────────────────────────────
export async function sendContactNotification(submission: ContactSubmission) {
  const html = shell(
    h1(`New ${submission.type} enquiry`) +
    p(`<strong style="color:#FDFCF8;">${escapeHtml(submission.name)}</strong>${submission.company ? ` — ${escapeHtml(submission.company)}` : ''}`) +
    p(`<a href="mailto:${escapeHtml(submission.email)}" style="color:#C9A84C;text-decoration:none;">${escapeHtml(submission.email)}</a>`) +
    `<div style="border-left:2px solid #C9A84C;padding:4px 0 4px 16px;margin:20px 0;">${p(escapeHtml(submission.message).replace(/\n/g, '<br/>'))}</div>` +
    p(`<span style="font-family:ui-sans-serif,system-ui,sans-serif;font-size:10px;letter-spacing:0.2em;color:#7A9E82;text-transform:uppercase;">Submitted ${submission.createdAt.toISOString()} · ${submission.id}</span>`)
  )
  return client().emails.send({
    from: FROM,
    to: NOTIFY,
    replyTo: submission.email,
    subject: `Vault · ${submission.type}: ${submission.name}`,
    html,
  })
}

// ─── 4. Contact auto-reply (to submitter) ─────────────────────────────────
export async function sendContactAutoReply(submission: ContactSubmission) {
  const lead =
    submission.type === 'investor'
      ? 'Thank you for your interest in Vault. A member of the founding team will follow up within 48 hours with the deck and data room access.'
      : submission.type === 'partner'
      ? 'Thank you for reaching out about a partnership. We will review your note and respond within a few business days.'
      : 'Thank you for reaching out. We will respond to press enquiries within two business days.'

  const html = shell(
    h1('We received your note.') +
    p(lead) +
    p('In the meantime, feel free to reply to this email with anything you would like us to have in front of us before we speak.') +
    sig()
  )
  return client().emails.send({
    from: FROM,
    to: submission.email,
    subject: 'Vault — received your message.',
    html,
  })
}
