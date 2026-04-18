'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { Counter } from '@/components/ui/Counter'
import { RevealText } from '@/components/ui/RevealText'
import { fadeUp, stagger } from '@/lib/animations'

const STATS = [
  { value: 843, label: 'Waitlist users', sub: 'Zero paid marketing' },
  { value: 6100, label: 'Items logged', sub: 'Across 7 categories, beta' },
  { value: 14, label: 'Insurer partners', sub: 'Accept Vault appraisal format' },
  { value: 79, label: 'NPS beta score', sub: 'First 120 users surveyed', prefix: 'NPS ' },
] as const

const TEAM = [
  'Founder: Lost $22K on a stolen Rolex insured for the 2018 price. 10-year collector across watches, vintage clothing, and jewellery. The gap cost me personally — I built Vault to close it for everyone.',
  'Co-founder: ex-Lemonade insurance product lead. Knows exactly how specialist insurers ingest appraisal data, what format they accept, and what the claims workflow looks like from inside.',
  'Data Lead: 3 years building pricing models at WatchBox. The secondary market aggregation pipeline is not a hypothesis — it\'s running across 7 categories in closed beta.',
  'Advisors: Lloyd\'s watch syndicate actuary · WatchCharts founding engineer · Vestiaire Collective authentication lead · Sotheby\'s jewellery specialist · Hodinkee commerce lead.',
]

export function Traction() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={stagger(0.08)}
      className="bg-onyx px-6 py-32 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-[1400px]">
        <motion.p
          variants={fadeUp}
          className="mb-12 font-syne text-micro uppercase tracking-[0.4em] text-gold"
        >
          Traction · 04
        </motion.p>

        <RevealText
          as="h2"
          className="mb-16 max-w-[24ch] font-cormorant font-light text-display-md text-off-white"
          emphasis={[
            { pattern: /^already$/i, className: 'italic text-gold' },
            { pattern: /^using$/i, className: 'italic text-gold' },
            { pattern: /^it[.,]?$/i, className: 'italic text-gold' },
          ]}
        >
          {`We built it. People are already using it.`}
        </RevealText>

        {/* Stats grid */}
        <motion.div
          variants={stagger(0.08)}
          className="grid grid-cols-2 border-b border-t border-white/10 md:grid-cols-4"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className={[
                'flex flex-col gap-2 p-8 md:p-10',
                i < STATS.length - 1 ? 'border-r border-white/5' : '',
                i < 2 ? 'border-b border-white/5 md:border-b-0' : '',
                i === 1 ? 'md:border-r' : '',
              ].join(' ')}
            >
              <span className="font-cormorant text-[52px] font-semibold leading-none text-gold">
                {stat.prefix ? <span>{stat.prefix}</span> : null}
                <Counter to={stat.value} />
              </span>
              <span className="mt-3 font-cormorant text-[16px] text-off-white">{stat.label}</span>
              <span className="font-syne text-micro uppercase tracking-[0.2em] text-warm-gray">
                {stat.sub}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Team */}
        <motion.p
          variants={fadeUp}
          className="mb-5 mt-20 font-syne text-micro uppercase tracking-[0.4em] text-gold"
        >
          The Team
        </motion.p>

        <motion.div variants={stagger(0.08)} className="grid gap-3 md:grid-cols-2">
          {TEAM.map((card, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="border-l-2 border-gold bg-gold/5 p-6 md:p-7"
            >
              <p className="font-cormorant text-body-sm leading-relaxed text-off-white/85">
                {card}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}
