'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { waitlistSchema, type WaitlistInput } from '@/lib/validations'

interface WaitlistFormProps {
  /** Visual variant — `light` for dark backgrounds, `dark` for light backgrounds. */
  variant?: 'light' | 'dark'
  /** Include the category checkboxes. */
  showCategories?: boolean
  /** Override the source label sent with the submission. */
  source?: string
  className?: string
}

type Status = 'idle' | 'loading' | 'success' | 'error'

const CATEGORIES = [
  { id: 'watches', label: 'Watches' },
  { id: 'jewellery', label: 'Jewellery' },
  { id: 'handbags', label: 'Handbags' },
  { id: 'vintage', label: 'Vintage' },
  { id: 'other', label: 'Other' },
] as const

export function WaitlistForm({
  variant = 'light',
  showCategories = true,
  source = 'homepage',
  className,
}: WaitlistFormProps) {
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<WaitlistInput>({
    resolver: zodResolver(waitlistSchema),
    defaultValues: { email: '', categories: [], source, website: '' },
  })

  const onSubmit = async (data: WaitlistInput) => {
    setStatus('loading')
    setErrorMsg(null)
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = (await res.json().catch(() => ({}))) as {
        success?: boolean
        message?: string
      }
      if (!res.ok || !json.success) {
        setStatus('error')
        setErrorMsg(json.message ?? 'Something went wrong. Please try again.')
        return
      }
      setStatus('success')
      reset()
    } catch {
      setStatus('error')
      setErrorMsg('Network error. Please try again.')
    }
  }

  // Palette depending on variant.
  const isLight = variant === 'light'
  const labelColor = isLight ? 'text-sage' : 'text-gold-dim'
  const inputBorder = isLight ? 'border-off-white/20 focus:border-gold' : 'border-onyx/20 focus:border-gold'
  const inputText = isLight ? 'text-off-white' : 'text-onyx'
  const chipBase = isLight
    ? 'border-off-white/25 text-off-white/70 has-[:checked]:border-gold has-[:checked]:bg-gold/10 has-[:checked]:text-gold'
    : 'border-onyx/20 text-onyx/70 has-[:checked]:border-forest has-[:checked]:bg-forest has-[:checked]:text-gold'
  const helperColor = isLight ? 'text-sage-pale/60' : 'text-warm-gray'

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn('relative w-full max-w-[520px]', className)}
      noValidate
    >
      {/* Honeypot — hidden from humans, catches bots. */}
      <div className="pointer-events-none absolute -left-[9999px] opacity-0" aria-hidden>
        <label>
          Website
          <input type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
        </label>
      </div>

      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 border border-green-ans/40 bg-green-ans/10 px-5 py-4"
          >
            <Check className="h-4 w-4 text-green-ans" strokeWidth={2.5} />
            <span className="font-cormorant text-body italic text-green-ans">
              You&apos;re on the list. Check your inbox.
            </span>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Email row */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <label htmlFor="waitlist-email" className="sr-only">
                  Email
                </label>
                <input
                  id="waitlist-email"
                  type="email"
                  autoComplete="email"
                  placeholder="your@email.com"
                  data-cursor="hover"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  disabled={status === 'loading'}
                  {...register('email')}
                  className={cn(
                    'w-full border-b bg-transparent pb-3 pt-2 font-cormorant text-body',
                    'transition-colors placeholder:italic placeholder:text-warm-gray',
                    'disabled:opacity-50',
                    inputBorder,
                    inputText,
                  )}
                />
                {errors.email && (
                  <p className="mt-2 font-syne text-[10px] uppercase tracking-[0.2em] text-flaw-red">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                data-cursor="cta"
                className={cn(
                  'group relative flex items-center justify-center gap-2 bg-gold px-8 py-4',
                  'font-syne text-micro uppercase tracking-[0.3em] text-forest',
                  'transition-[transform,filter] duration-300 ease-out',
                  'hover:scale-[1.01] hover:brightness-110',
                  'disabled:cursor-not-allowed disabled:opacity-60',
                )}
                aria-label="Join the Vault waitlist"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="h-3 w-3 animate-spin" />
                    <span>Submitting</span>
                  </>
                ) : (
                  <span>Request Access</span>
                )}
              </button>
            </div>

            {/* Categories */}
            {showCategories && (
              <div className="mt-6">
                <p className={cn('mb-3 font-syne text-micro uppercase tracking-[0.3em]', labelColor)}>
                  Which do you collect? <span className="opacity-60">(optional)</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => (
                    <label
                      key={cat.id}
                      data-cursor="hover"
                      className={cn(
                        'cursor-pointer border px-4 py-2 font-syne text-micro uppercase tracking-[0.2em]',
                        'transition-all duration-300 ease-out',
                        chipBase,
                      )}
                    >
                      <input
                        type="checkbox"
                        value={cat.id}
                        className="sr-only"
                        {...register('categories')}
                      />
                      <span>{cat.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Error */}
            {status === 'error' && errorMsg && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4 font-syne text-micro uppercase tracking-[0.2em] text-flaw-red"
              >
                {errorMsg}
              </motion.p>
            )}

            {/* Disclaimer */}
            <p className={cn('mt-5 font-cormorant text-caption italic', helperColor)}>
              No spam. One note when we launch.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  )
}
