'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { RevealText } from '@/components/ui/RevealText'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { fadeUp, stagger } from '@/lib/animations'

const FUND_ITEMS = [
  {
    pct: 40,
    name: 'Product & Engineering',
    amount: '$800K',
    desc: 'CV model, data pipeline, AI appraisal engine, insurer API integrations.',
  },
  {
    pct: 30,
    name: 'Growth & GTM',
    amount: '$600K',
    desc: 'Collector community, Hodinkee & Vestiaire partnerships, launch events.',
  },
  {
    pct: 20,
    name: 'Insurance Partnerships',
    amount: '$400K',
    desc: 'Regulatory compliance, expanding to 30 insurer partners.',
  },
  {
    pct: 10,
    name: 'Operations & Legal',
    amount: '$200K',
    desc: 'Data licensing, financial regulations, team equity.',
  },
]

const MILESTONES = [
  {
    quarter: 'Q3 2026',
    text: 'Public launch, watches. 5,000 paying users. 20 insurer partners.',
  },
  {
    quarter: 'Q1 2027',
    text: '$500K ARR. Add jewellery + handbags. 50,000 items tracked.',
  },
  {
    quarter: 'Q3 2027',
    text: '$1.5M ARR. Vintage clothing live. UK + EU launch. Series A ready.',
  },
  {
    quarter: 'Q1 2028',
    text: 'Series A close. Art + antiques. 200,000 items. Dataset becomes the product.',
  },
]

export function Ask() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <motion.section
      id="invest"
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={stagger(0.1)}
      className="bg-cream px-6 py-32 text-onyx md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-[1400px]">
        <motion.p
          variants={fadeUp}
          className="mb-12 font-syne text-micro uppercase tracking-[0.4em] text-gold-dim"
        >
          The Ask · 07
        </motion.p>

        <RevealText
          as="h2"
          className="mb-20 max-w-[22ch] font-cormorant font-normal text-display-md text-onyx"
          emphasis={[
            { pattern: /^\$2M$/i, className: 'italic text-forest' },
            { pattern: /^Seed[.,]?$/i, className: 'italic text-forest' },
            { pattern: /^\$1\.5M$/i, className: 'italic text-forest' },
            { pattern: /^ARR[.,]?$/i, className: 'italic text-forest' },
          ]}
        >
          {`Raising $2M Seed. 18 months. $1.5M ARR.`}
        </RevealText>

        <div className="grid gap-16 md:grid-cols-2 md:gap-20">
          {/* LEFT — Use of Funds */}
          <div>
            <motion.p
              variants={fadeUp}
              className="mb-7 font-syne text-micro uppercase tracking-[0.4em] text-gold-dim"
            >
              Use of Funds
            </motion.p>

            <motion.div variants={stagger(0.1)} className="flex flex-col">
              {FUND_ITEMS.map((item, i) => (
                <motion.div
                  key={item.name}
                  variants={fadeUp}
                  className="border-b border-black/10 pb-5 pt-5"
                >
                  <ProgressBar value={item.pct} delay={i * 0.1} />
                  <div className="mt-4 flex items-baseline justify-between gap-6">
                    <div>
                      <p className="font-cormorant text-[16px] font-medium text-onyx">
                        {item.pct}% · {item.name}
                      </p>
                      <p className="mt-1 font-cormorant text-[13px] leading-relaxed text-[#666]">
                        {item.desc}
                      </p>
                    </div>
                    <span className="shrink-0 font-cormorant text-[22px] italic text-gold-dim">
                      {item.amount}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — Milestones */}
          <div>
            <motion.p
              variants={fadeUp}
              className="mb-7 font-syne text-micro uppercase tracking-[0.4em] text-gold-dim"
            >
              18-Month Milestones
            </motion.p>

            <motion.div variants={stagger(0.1)} className="flex flex-col">
              {MILESTONES.map((m) => (
                <motion.div
                  key={m.quarter}
                  variants={fadeUp}
                  className="flex gap-6 border-b border-black/10 py-5"
                >
                  <span className="min-w-[72px] pt-1 font-syne text-[10px] uppercase tracking-[0.2em] text-gold-dim">
                    {m.quarter}
                  </span>
                  <p className="font-cormorant text-[15px] leading-relaxed text-[#333]">
                    {m.text}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
