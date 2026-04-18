'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { RevealText } from '@/components/ui/RevealText'
import { fadeUp, stagger } from '@/lib/animations'
import { cn } from '@/lib/utils'

const CHALLENGES = [
  {
    num: '01',
    strong: 'No centralised price database across categories',
    text:
      'WatchCharts has watches. WorthPoint has antiques. Vestiaire has fashion. No single corpus spans all luxury. Each platform guards its data.',
  },
  {
    num: '02',
    strong: 'Condition is non-standard and subjective',
    text:
      "A 'very good' handbag on one platform is 'good' on another. Until condition is machine-readable, comparables are unreliable.",
  },
  {
    num: '03',
    strong: 'Provenance gaps destroy trust in the data',
    text:
      'An unverifiable Chanel piece is worth 30–60% less than one with full papers. Most secondary market data does not capture provenance.',
  },
  {
    num: '04',
    strong: 'Superfakes are making CV authentication harder',
    text:
      'Counterfeit quality has reached parity in some categories. Vault layers CV + serial number validation + expert review for flagged items.',
  },
]

const COMPETITORS = [
  { name: 'WatchCharts', category: 'Watches only', gap: 'No insurance link' },
  { name: 'Vestiaire Collective', category: 'Fashion resale', gap: 'No valuation / insurance' },
  { name: 'Entrupy', category: 'Handbags, auth only', gap: 'No ongoing tracking' },
  { name: 'WorthPoint', category: 'Antiques, collectibles', gap: 'Historical data only' },
  { name: 'Mearto / ValueMyStuff', category: 'Multi-category', gap: 'Manual, one-time, slow' },
  { name: 'Hodinkee Insurance', category: 'Watch insurance only', gap: 'Single carrier' },
]

export function HardPart() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={stagger(0.1)}
      className="bg-cream px-6 py-32 text-onyx md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-16 md:grid-cols-2 md:gap-20">
          {/* LEFT — challenges */}
          <div className="md:border-r md:border-black/10 md:pr-12">
            <motion.p
              variants={fadeUp}
              className="mb-6 font-syne text-micro uppercase tracking-[0.4em] text-gold-dim"
            >
              Data Challenges
            </motion.p>

            <RevealText
              as="h3"
              className="mb-10 font-cormorant font-normal text-display-sm text-onyx"
            >
              Why this hasn&apos;t been built before.
            </RevealText>

            <motion.p variants={fadeUp} className="mb-10 max-w-[52ch] font-cormorant text-body text-onyx/75">
              Building a cross-category luxury valuation engine is genuinely hard. The data does
              not exist in one place — it lives in auction house PDFs, dealer invoices, and platform
              listing histories never aggregated.
            </motion.p>

            <motion.ul variants={stagger(0.08)} className="border-t border-black/10">
              {CHALLENGES.map(({ num, strong, text }) => (
                <motion.li
                  key={num}
                  variants={fadeUp}
                  className="flex gap-5 border-b border-black/10 py-5"
                >
                  <span className="min-w-[28px] pt-1 font-syne text-micro uppercase tracking-[0.3em] text-gold-dim">
                    {num}
                  </span>
                  <div>
                    <strong className="mb-1 block font-cormorant text-[18px] font-semibold text-onyx">
                      {strong}
                    </strong>
                    <p className="font-cormorant text-body-sm leading-relaxed text-[#3A3A3A]">
                      {text}
                    </p>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          {/* RIGHT — competitor table */}
          <div>
            <motion.p
              variants={fadeUp}
              className="mb-6 font-syne text-micro uppercase tracking-[0.4em] text-gold-dim"
            >
              The adjacent field.
            </motion.p>

            <RevealText
              as="h3"
              className="mb-10 font-cormorant font-normal text-display-sm text-onyx"
            >
              Adjacent players. None cross-category.
            </RevealText>

            <motion.div variants={fadeUp} className="w-full">
              <div className="grid grid-cols-[2fr_1.3fr_1fr] gap-4 border-b-2 border-forest pb-3">
                <span className="font-syne text-micro uppercase tracking-[0.2em] text-forest">
                  Platform
                </span>
                <span className="font-syne text-micro uppercase tracking-[0.2em] text-forest">
                  Category
                </span>
                <span className="text-right font-syne text-micro uppercase tracking-[0.2em] text-forest">
                  Gap
                </span>
              </div>

              {COMPETITORS.map((c) => (
                <Row key={c.name} name={c.name} category={c.category} gap={c.gap} />
              ))}

              <div className="mt-2 grid grid-cols-[2fr_1.3fr_1fr] gap-4 border-t-2 border-forest bg-forest/5 py-5 pl-3">
                <span className="font-cormorant text-[17px] font-bold text-forest">
                  VAULT <span className="text-gold">★</span>
                </span>
                <span className="font-syne text-[10px] font-bold uppercase tracking-[0.15em] text-forest">
                  All categories
                </span>
                <span className="text-right font-cormorant text-caption font-bold italic text-forest">
                  Live · Insured · Tracked
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

function Row({ name, category, gap }: { name: string; category: string; gap: string }) {
  return (
    <div className={cn('grid grid-cols-[2fr_1.3fr_1fr] gap-4 border-b border-black/10 py-4')}>
      <span className="font-cormorant text-[17px] font-medium text-onyx">{name}</span>
      <span className="self-center font-syne text-[10px] uppercase tracking-[0.15em] text-warm-gray">
        {category}
      </span>
      <span className="self-center text-right font-cormorant text-caption italic text-[#888]">
        {gap}
      </span>
    </div>
  )
}
