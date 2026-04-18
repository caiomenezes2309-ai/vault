'use client'

import { useContactModal } from '@/components/ui/ModalProvider'

export function Footer() {
  const { openContact } = useContactModal()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-gold/15 bg-onyx">
      <div className="flex flex-col gap-8 px-6 py-12 md:flex-row md:items-end md:justify-between md:px-12 md:py-16">
        {/* Wordmark block */}
        <div>
          <p className="font-syne text-label font-extrabold uppercase tracking-[0.5em] text-gold">
            VAULT
          </p>
          <p className="mt-3 font-cormorant text-body-sm italic text-sage-pale/50">
            Intelligence for luxury collections.
          </p>
        </div>

        {/* Contact block */}
        <div className="flex flex-col gap-2 md:items-end">
          <a
            href="mailto:hello@vaultcollection.ai"
            data-cursor="hover"
            className="nav-link font-syne text-micro uppercase tracking-[0.3em] text-off-white/70 transition-colors hover:text-gold"
          >
            hello@vaultcollection.ai
          </a>
          <button
            type="button"
            onClick={() => openContact('investor')}
            data-cursor="hover"
            className="nav-link font-syne text-micro uppercase tracking-[0.3em] text-off-white/70 transition-colors hover:text-gold"
          >
            Investor enquiries
          </button>
          <button
            type="button"
            onClick={() => openContact('press')}
            data-cursor="hover"
            className="nav-link font-syne text-micro uppercase tracking-[0.3em] text-off-white/70 transition-colors hover:text-gold"
          >
            Press
          </button>
        </div>
      </div>

      <div className="border-t border-white/5 px-6 py-6 md:px-12">
        <p className="font-syne text-micro uppercase tracking-[0.25em] text-warm-gray">
          © {year} Vault Collection Inc.  ·  Seed round closing April 2026
        </p>
      </div>
    </footer>
  )
}
