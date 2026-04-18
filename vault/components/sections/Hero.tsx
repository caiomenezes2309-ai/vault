'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { GrainOverlay } from '@/components/ui/GrainOverlay'
import { Counter } from '@/components/ui/Counter'
import { RevealText } from '@/components/ui/RevealText'
import { fadeUp } from '@/lib/animations'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollY } = useScroll()
  const ghostY = useTransform(scrollY, [0, 1000], [0, -120])
  const ghostOpacity = useTransform(scrollY, [0, 600], [1, 0.3])

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-forest pt-32"
    >
      <GrainOverlay opacity={0.03} />

      {/* Ghost wordmark */}
      <motion.div
        aria-hidden
        style={{ y: ghostY, opacity: ghostOpacity }}
        className="pointer-events-none absolute bottom-[-4vw] right-[-2vw] z-0 select-none leading-none"
      >
        <span
          className="block font-cormorant font-light leading-[0.75]"
          style={{
            fontSize: '28vw',
            color: 'rgba(201, 168, 76, 0.05)',
            letterSpacing: '-0.04em',
          }}
        >
          VAULT
        </span>
      </motion.div>

      {/* Subtle radial glow bottom-centre */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 40% at 20% 90%, rgba(201,168,76,0.06), transparent 60%)',
        }}
      />

      {/* Content */}
      <div id="hero-content" className="relative z-10 px-6 pt-4 md:px-12 md:pt-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 font-syne text-micro uppercase tracking-[0.4em] text-gold md:mb-16"
        >
          Collection Intelligence Platform · Seed Round 2026
        </motion.p>

        <RevealText
          as="h1"
          className="max-w-[18ch] font-cormorant font-light text-display-xl text-off-white"
          stagger={0.045}
          delay={0.4}
          emphasis={[
            { pattern: /^(undervalued|underinsured|unprotected)[.,]?$/i, className: 'italic text-gold' },
            { pattern: /^and$/i, className: 'italic text-gold' },
          ]}
        >
          {`Every luxury object
has a story.
Most are undervalued,
underinsured,
and unprotected.`}
        </RevealText>
      </div>

      {/* Bottom bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mt-20 border-t border-gold/20"
      >
        <div className="flex flex-col gap-10 px-6 py-8 md:flex-row md:items-end md:justify-between md:gap-16 md:px-12 md:py-10">
          {/* Descriptor */}
          <motion.p
            variants={fadeUp}
            className="max-w-[44ch] font-cormorant text-body-lg font-light italic text-off-white/70"
          >
            The intelligence layer for luxury collections. Know what your watches, jewellery,
            handbags, and antiques are worth — right now.
          </motion.p>

          {/* Stats */}
          <div className="flex flex-wrap gap-10 md:flex-nowrap md:gap-16">
            <Stat
              value={<Counter to={360} prefix="$" suffix="B" />}
              label="Secondhand luxury by 2030"
            />
            <Stat
              value={<Counter to={10} prefix="$" suffix="B" />}
              label="Authentication market 2035"
            />
            <Stat value={<span>0</span>} label="Cross-category platforms" />
          </div>
        </div>
      </motion.div>
    </section>
  )
}

function Stat({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="font-cormorant text-[44px] font-semibold leading-none text-gold">
        {value}
      </span>
      <span className="font-syne text-micro uppercase tracking-[0.25em] text-sage">{label}</span>
    </div>
  )
}
