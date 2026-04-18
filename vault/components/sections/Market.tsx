'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { Counter } from '@/components/ui/Counter'
import { RevealText } from '@/components/ui/RevealText'
import { fadeUp, stagger } from '@/lib/animations'
import { cn } from '@/lib/utils'

const MARKET = [
  {
    label: 'TAM',
    value: 360,
    suffix: 'B',
    prefix: '$',
    description:
      'Global secondhand luxury by 2030. Every object in this market needs accurate, current valuation data. Almost none have it.',
    highlight: false,
  },
  {
    label: 'SAM',
    value: 12.3,
    suffix: 'B',
    prefix: '$',
    decimals: 1,
    description:
      'Personal valuables insurance market by 2032. Growing at 7%+ annually as collectors discover coverage gaps after claims.',
    highlight: true,
  },
  {
    label: 'SOM',
    value: 68,
    suffix: 'M',
    prefix: '$',
    description:
      'At 150K subscribers · $26/mo blended ARPU + insurer referral fees. Less than 1% of the US + UK + EU collector base.',
    highlight: false,
  },
] as const

export function Market() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={stagger(0.1)}
      className="bg-forest-lo px-6 py-32 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-[1400px]">
        <motion.p
          variants={fadeUp}
          className="mb-12 font-syne text-micro uppercase tracking-[0.4em] text-gold"
        >
          Market · 06
        </motion.p>

        <RevealText
          as="h2"
          className="mb-20 max-w-[22ch] font-cormorant font-light text-display-md text-off-white"
          emphasis={[
            { pattern: /^\$360$/i, className: 'italic text-gold' },
            { pattern: /^billion$/i, className: 'italic text-gold' },
          ]}
        >
          {`A $360 billion market without an intelligence layer.`}
        </RevealText>

        <motion.div
          variants={stagger(0.1)}
          className="grid grid-cols-1 border-t border-gold/20 md:grid-cols-3"
        >
          {MARKET.map((col, i) => {
            const decimals = 'decimals' in col ? col.decimals : 0
            return (
              <motion.div
                key={col.label}
                variants={fadeUp}
                className={cn(
                  'flex flex-col p-8 md:p-10',
                  i < MARKET.length - 1 ? 'border-b border-gold/15 md:border-b-0 md:border-r' : '',
                  col.highlight && 'relative md:-mt-px md:border-t-2 md:border-t-gold',
                )}
              >
                <span
                  className={cn(
                    'mb-6 font-syne text-micro uppercase tracking-[0.3em]',
                    col.highlight ? 'text-gold' : 'text-sage',
                  )}
                >
                  {col.label}
                </span>
                <span
                  className={cn(
                    'mb-6 font-cormorant text-[72px] font-semibold leading-none',
                    col.highlight ? 'text-gold' : 'text-off-white/40',
                  )}
                >
                  <Counter
                    to={col.value}
                    prefix={col.prefix}
                    suffix={col.suffix}
                    decimals={decimals}
                  />
                </span>
                <p className="font-cormorant text-body-sm leading-relaxed text-sage-pale/70">
                  {col.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="mt-10 border-t border-gold/10 pt-6 font-syne text-micro uppercase leading-relaxed tracking-[0.15em] text-sage"
        >
          BCG × Vestiaire Collective 2025 · Global Growths Insights 2026 · ECI Jewelers Private
          Collection Insurance 2026 · Mordor Intelligence 2026
        </motion.p>
      </div>
    </motion.section>
  )
}
