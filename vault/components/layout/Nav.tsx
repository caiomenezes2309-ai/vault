'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useContactModal } from '@/components/ui/ModalProvider'

const LINKS: { label: string; href: string; modal?: boolean }[] = [
  { label: 'The Gap', href: '#gap' },
  { label: 'Product', href: '#product' },
  { label: 'Model', href: '#model' },
  { label: 'Invest', href: '#invest', modal: true },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const { openContact } = useContactModal()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50',
        'transition-[background,backdrop-filter,padding] duration-500 ease-out',
        scrolled ? 'bg-onyx/70 py-4 backdrop-blur-md' : 'bg-transparent py-6',
      )}
    >
      <motion.nav
        aria-label="Primary"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center justify-between px-6 md:px-12"
        style={{ mixBlendMode: scrolled ? 'normal' : 'difference' }}
      >
        {/* Wordmark */}
        <a
          href="#top"
          data-cursor="hover"
          className="font-syne text-label font-extrabold uppercase tracking-[0.4em] text-off-white"
          aria-label="Vault — back to top"
        >
          VAULT
        </a>

        {/* Links — desktop only */}
        <ul className="hidden items-center gap-10 md:flex">
          {LINKS.map((link, i) => (
            <motion.li
              key={link.href}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              {link.modal ? (
                <button
                  type="button"
                  onClick={() => openContact('investor')}
                  data-cursor="hover"
                  className="nav-link font-syne text-micro uppercase tracking-[0.3em] text-off-white"
                >
                  {link.label}
                </button>
              ) : (
                <a
                  href={link.href}
                  data-cursor="hover"
                  className="nav-link font-syne text-micro uppercase tracking-[0.3em] text-off-white"
                >
                  {link.label}
                </a>
              )}
            </motion.li>
          ))}
        </ul>

        {/* Mobile — subtle scroll indicator */}
        <AnimatePresence>
          {!scrolled && (
            <motion.span
              key="scroll-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="font-syne text-micro uppercase tracking-[0.3em] text-off-white md:hidden"
              aria-hidden
            >
              Scroll ↓
            </motion.span>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  )
}
