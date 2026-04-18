'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { GrainOverlay } from '@/components/ui/GrainOverlay'
import { RevealText } from '@/components/ui/RevealText'
import { WaitlistForm } from '@/components/ui/WaitlistForm'
import { useContactModal } from '@/components/ui/ModalProvider'
import { fadeUp, stagger } from '@/lib/animations'
import { useInView } from 'react-intersection-observer'

export function Close() {
  const { openContact } = useContactModal()
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  // Slower parallax than hero — the ghost drifts more subtly here.
  const { scrollY } = useScroll()
  const ghostY = useTransform(scrollY, [2000, 6000], [0, -80])

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={stagger(0.15)}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-forest px-6 py-32 md:px-12 md:py-40"
    >
      <GrainOverlay opacity={0.03} />

      {/* Ghost wordmark */}
      <motion.div
        aria-hidden
        style={{ y: ghostY }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <span
          className="select-none font-cormorant font-light leading-none"
          style={{
            fontSize: '30vw',
            color: 'rgba(201, 168, 76, 0.04)',
            letterSpacing: '-0.04em',
          }}
        >
          VAULT
        </span>
      </motion.div>

      {/* Radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 60%, rgba(201,168,76,0.08), transparent 70%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[780px] flex-col items-center text-center">
        <motion.p
          variants={fadeUp}
          className="mb-8 font-syne text-label font-extrabold uppercase tracking-[0.5em] text-gold"
        >
          VAULT
        </motion.p>

        <RevealText
          as="h2"
          className="font-cormorant font-light text-display-md text-off-white"
          emphasis={[
            { pattern: /^what$/i, className: 'italic text-gold' },
            { pattern: /^it['’‘]s$/i, className: 'italic text-gold' },
            { pattern: /^worth[.,]?$/i, className: 'italic text-gold' },
          ]}
        >
          {`Collectors spend lifetimes
building something beautiful.
They deserve to know
what it's worth.`}
        </RevealText>

        <motion.p
          variants={fadeUp}
          className="mx-auto mb-12 mt-6 max-w-[560px] font-cormorant text-body-lg italic text-sage-pale/70"
        >
          The intelligence layer for luxury collections has never been built. Not because the need
          isn&apos;t there — but because the data is hard, the categories are fragmented, and the
          insurer relationships take years to build. We&apos;ve done the hard part. The rest is
          software.
        </motion.p>

        <motion.div variants={fadeUp} className="w-full">
          <WaitlistForm variant="light" showCategories={false} source="close" />
        </motion.div>

        {/* OR divider */}
        <motion.div
          variants={fadeUp}
          className="my-10 flex w-full max-w-[480px] items-center gap-4"
        >
          <span className="h-px flex-1 bg-gold/15" />
          <span className="font-syne text-micro uppercase tracking-[0.4em] text-sage-pale/40">
            Or
          </span>
          <span className="h-px flex-1 bg-gold/15" />
        </motion.div>

        {/* Investor CTA */}
        <motion.button
          variants={fadeUp}
          type="button"
          onClick={() => openContact('investor')}
          data-cursor="cta"
          className="group inline-flex items-center gap-3 border border-gold/40 px-8 py-4 font-syne text-micro uppercase tracking-[0.3em] text-gold transition-all duration-500 hover:border-gold hover:bg-gold/5"
          aria-label="Request the investor deck"
        >
          Request a Deck
          <span
            aria-hidden
            className="inline-block transition-transform duration-500 group-hover:translate-x-1"
          >
            →
          </span>
        </motion.button>

        {/* Contact line */}
        <motion.p
          variants={fadeUp}
          className="mt-12 font-syne text-micro uppercase leading-loose tracking-[0.25em] text-sage-pale/40"
        >
          SEED ROUND · $2M · APRIL 2026
          <br />
          <a
            href="mailto:hello@vaultcollection.ai"
            data-cursor="hover"
            className="transition-colors hover:text-gold"
          >
            HELLO@VAULTCOLLECTION.AI
          </a>
        </motion.p>
      </div>
    </motion.section>
  )
}
