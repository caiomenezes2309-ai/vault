'use client'

import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Loader2, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { contactSchema, type ContactInput } from '@/lib/validations'

interface ContactModalProps {
  open: boolean
  onClose: () => void
  defaultType?: ContactInput['type']
}

type Status = 'idle' | 'loading' | 'success' | 'error'

const inputCx = cn(
  'w-full border-b border-onyx/20 bg-transparent pb-3 pt-2',
  'font-cormorant text-body text-onyx',
  'transition-colors placeholder:italic placeholder:text-warm-gray',
  'focus:border-gold focus:outline-none',
  'disabled:opacity-50',
)

export function ContactModal({ open, onClose, defaultType = 'investor' }: ContactModalProps) {
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      type: defaultType,
      message: '',
      website: '',
    },
  })

  // Escape to close + scroll lock.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  // Reset state when the modal reopens.
  useEffect(() => {
    if (open) {
      setStatus('idle')
      setErrorMsg(null)
    }
  }, [open])

  const onSubmit = async (data: ContactInput) => {
    setStatus('loading')
    setErrorMsg(null)
    try {
      const res = await fetch('/api/contact', {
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

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[200]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={onClose}
            className="absolute inset-0 bg-onyx/80 backdrop-blur-sm"
            aria-hidden
          />

          {/* Panel */}
          <motion.aside
            initial={{ x: '100%', opacity: 0.8 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[480px] flex-col overflow-y-auto bg-cream shadow-[0_0_60px_rgba(0,0,0,0.4)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              data-cursor="hover"
              className="absolute right-6 top-6 z-10 p-2 text-warm-gray transition-colors hover:text-onyx"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <div className="flex min-h-full flex-col p-10 pt-20 md:p-12 md:pt-24">
              <p className="mb-4 font-syne text-micro uppercase tracking-[0.4em] text-gold-dim">
                VAULT
              </p>
              <h2
                id="contact-modal-title"
                className="mb-10 font-cormorant font-light text-display-sm text-onyx"
              >
                Get in touch.
              </h2>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col gap-4"
                >
                  <div className="flex h-12 w-12 items-center justify-center border border-green-ans/40 bg-green-ans/10">
                    <Check className="h-5 w-5 text-green-ans" strokeWidth={2} />
                  </div>
                  <p className="font-cormorant text-[22px] font-light text-onyx">
                    Thank you. We&apos;ll be in touch shortly.
                  </p>
                  <p className="font-cormorant text-body-sm italic text-onyx/60">
                    A confirmation has been sent to your email. We respond within 48 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="relative flex flex-col gap-7" noValidate>
                  {/* Honeypot */}
                  <div className="pointer-events-none absolute -left-[9999px] opacity-0" aria-hidden>
                    <input type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
                  </div>

                  <Field label="Name" error={errors.name?.message}>
                    <input
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      className={inputCx}
                      data-cursor="hover"
                      disabled={status === 'loading'}
                      {...register('name')}
                    />
                  </Field>

                  <Field label="Email" error={errors.email?.message}>
                    <input
                      type="email"
                      autoComplete="email"
                      placeholder="your@email.com"
                      className={inputCx}
                      data-cursor="hover"
                      disabled={status === 'loading'}
                      {...register('email')}
                    />
                  </Field>

                  <Field label="Company" error={errors.company?.message} optional>
                    <input
                      type="text"
                      autoComplete="organization"
                      placeholder="Fund, firm, or press outlet"
                      className={inputCx}
                      data-cursor="hover"
                      disabled={status === 'loading'}
                      {...register('company')}
                    />
                  </Field>

                  <Field label="Enquiry type" error={errors.type?.message}>
                    <select
                      className={cn(inputCx, 'appearance-none pr-6')}
                      data-cursor="hover"
                      disabled={status === 'loading'}
                      {...register('type')}
                    >
                      <option value="investor">Investor</option>
                      <option value="partner">Partner</option>
                      <option value="press">Press</option>
                    </select>
                  </Field>

                  <Field label="Message" error={errors.message?.message}>
                    <textarea
                      rows={5}
                      placeholder="What would you like us to have in front of us?"
                      className={cn(inputCx, 'resize-none pt-3')}
                      data-cursor="hover"
                      disabled={status === 'loading'}
                      {...register('message')}
                    />
                  </Field>

                  {status === 'error' && errorMsg && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="font-syne text-micro uppercase tracking-[0.2em] text-flaw-red"
                    >
                      {errorMsg}
                    </motion.p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    data-cursor="cta"
                    className={cn(
                      'mt-2 flex w-full items-center justify-center gap-2 bg-gold px-8 py-4',
                      'font-syne text-micro uppercase tracking-[0.3em] text-forest',
                      'transition-[transform,filter] duration-300 ease-out',
                      'hover:scale-[1.01] hover:brightness-110',
                      'disabled:cursor-not-allowed disabled:opacity-60',
                    )}
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="h-3 w-3 animate-spin" />
                        <span>Sending</span>
                      </>
                    ) : (
                      <span>Send Enquiry</span>
                    )}
                  </button>

                  <p className="mt-1 font-cormorant text-caption italic text-warm-gray">
                    Responses within 48 hours. Seed round closing April 2026.
                  </p>
                </form>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}

// ─── Small field wrapper ──────────────────────────────────────────────────
function Field({
  label,
  error,
  optional,
  children,
}: {
  label: string
  error?: string
  optional?: boolean
  children: React.ReactNode
}) {
  return (
    <div>
      <label className="mb-1 block font-syne text-micro uppercase tracking-[0.3em] text-gold-dim">
        {label}
        {optional && <span className="ml-2 normal-case tracking-normal text-warm-gray">(optional)</span>}
      </label>
      {children}
      {error && (
        <p className="mt-2 font-syne text-micro uppercase tracking-[0.2em] text-flaw-red">{error}</p>
      )}
    </div>
  )
}
