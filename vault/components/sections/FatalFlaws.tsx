'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { RevealText } from '@/components/ui/RevealText'
import { fadeUp, stagger } from '@/lib/animations'
import { cn } from '@/lib/utils'

type Risk = 'high' | 'medium'

const FLAWS: {
  num: string
  risk: Risk
  title: string
  truth: string
  response: string
}[] = [
  {
    num: '01',
    risk: 'high',
    title:
      'WatchCharts or Vestiaire add an insurance alert. Our core feature is free.',
    truth:
      'Both have category-specific price data. If they ship a gap alert, why pay for Vault?',
    response:
      "They are single-category data companies. Insurers won't accept a WatchCharts PDF. Our cross-category insurer distribution is the moat, not the data. We integrate their feeds as inputs.",
  },
  {
    num: '02',
    risk: 'medium',
    title:
      'Vintage clothing data is too thin to build a reliable valuation engine.',
    truth:
      'Vintage fashion pricing is notoriously noisy. A bad valuation is worse than none.',
    response:
      'We launch watches first — the most data-rich category. Clothing is Year 2. We never present thin data as fact. Confidence intervals are shown explicitly.',
  },
  {
    num: '03',
    risk: 'high',
    title:
      "Insurers won't accept an AI-generated appraisal document across all categories.",
    truth:
      'Insurers are conservative, especially for unfamiliar categories.',
    response:
      '14 specialist insurers already accept our format for watches and jewellery — we built the template with them before writing product code. Each category is sequenced with insurer sign-off milestones.',
  },
  {
    num: '04',
    risk: 'medium',
    title:
      'Cross-category is a distraction — going wide kills depth in each vertical.',
    truth:
      'Every category has unique data needs. Spreading across 7 might mean excelling at none.',
    response:
      'Year 1 is watches only — full depth. Year 2 adds jewellery and handbags — the data model is nearly identical. Depth first, breadth earned.',
  },
]

export function FatalFlaws() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={stagger(0.1)}
      className="bg-parchment px-6 py-32 text-onyx md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-[1400px]">
        <motion.p
          variants={fadeUp}
          className="mb-12 font-syne text-micro uppercase tracking-[0.4em] text-flaw-red"
        >
          Pressure Test · 05
        </motion.p>

        <RevealText
          as="h2"
          className="mb-16 max-w-[26ch] font-cormorant font-normal text-display-md text-onyx"
        >
          We ran the fatal flaws exercise. Here is what we found.
        </RevealText>

        <div className="grid grid-cols-1 gap-[2px] bg-black/10 md:grid-cols-2">
          {FLAWS.map((flaw) => (
            <FlawCard key={flaw.num} flaw={flaw} />
          ))}
        </div>
      </div>
    </motion.section>
  )
}

function FlawCard({
  flaw,
}: {
  flaw: {
    num: string
    risk: Risk
    title: string
    truth: string
    response: string
  }
}) {
  const borderColor = flaw.risk === 'high' ? 'border-flaw-red' : 'border-flaw-amber'
  const pillBg = flaw.risk === 'high' ? 'bg-flaw-red/10 text-flaw-red' : 'bg-flaw-amber/10 text-flaw-amber'
  const numColor = flaw.risk === 'high' ? 'text-flaw-red' : 'text-flaw-amber'

  return (
    <motion.div variants={fadeUp} className="flex flex-col overflow-hidden bg-parchment">
      {/* Top — the flaw itself */}
      <div className={cn('border-l-[3px] border-b border-black/10 p-7 md:p-8', borderColor)}>
        <div className="mb-3 flex items-center gap-3">
          <span className={cn('font-syne text-micro uppercase tracking-[0.3em]', numColor)}>
            Flaw {flaw.num}
          </span>
          <span
            className={cn(
              'px-2 py-[3px] font-syne text-micro uppercase tracking-[0.2em]',
              pillBg,
            )}
          >
            {flaw.risk === 'high' ? 'High risk' : 'Medium risk'}
          </span>
        </div>
        <h3 className="mb-3 font-cormorant text-[20px] font-semibold leading-tight text-onyx">
          {flaw.title}
        </h3>
        <p className="font-cormorant text-caption leading-relaxed text-[#555]">
          {flaw.truth}
        </p>
      </div>

      {/* Bottom — our response */}
      <div className="border-l-[3px] border-green-ans bg-green-ans/[0.07] p-7 md:p-8">
        <p className="mb-2 font-syne text-micro uppercase tracking-[0.3em] text-green-ans">
          Our answer
        </p>
        <p className="font-cormorant text-caption leading-relaxed text-[#2A2A2A]">
          {flaw.response}
        </p>
      </div>
    </motion.div>
  )
}
