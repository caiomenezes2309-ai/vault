import { z } from 'zod'

// ─── Waitlist ─────────────────────────────────────────────────────────────
export const waitlistSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .email('Please enter a valid email')
    .max(254, 'Email is too long')
    .toLowerCase(),
  categories: z
    .array(z.enum(['watches', 'jewellery', 'handbags', 'vintage', 'other']))
    .max(5)
    .optional()
    .default([]),
  source: z.string().max(64).optional().default('homepage'),
  // Honeypot — bots fill this, humans don't see it.
  website: z.string().max(0).optional(),
})

export type WaitlistInput = z.infer<typeof waitlistSchema>

// ─── Contact ──────────────────────────────────────────────────────────────
export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name is too short').max(120),
  email: z.string().trim().email('Please enter a valid email').max(254).toLowerCase(),
  company: z.string().trim().max(160).optional().or(z.literal('')),
  type: z.enum(['investor', 'partner', 'press'], {
    errorMap: () => ({ message: 'Please select a category' }),
  }),
  message: z.string().trim().min(20, 'Please write at least 20 characters').max(4000),
  website: z.string().max(0).optional(),
})

export type ContactInput = z.infer<typeof contactSchema>

// ─── Analytics ────────────────────────────────────────────────────────────
export const analyticsSchema = z.object({
  event: z.enum(['page_view', 'cta_click', 'section_view', 'form_submit']),
  section: z.string().max(64).optional(),
  metadata: z.record(z.unknown()).optional(),
})

export type AnalyticsInput = z.infer<typeof analyticsSchema>
