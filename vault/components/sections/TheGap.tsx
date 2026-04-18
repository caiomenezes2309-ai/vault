'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { Counter } from '@/components/ui/Counter'
import { RevealText } from '@/components/ui/RevealText'
import { fadeUp, stagger } from '@/lib/animations'
import { cn } from '@/lib/utils'

const ACTIVE_PILLS = ['Watches', 'Jewellery', 'Handbags', 'Vintage Clothing']
const HOLLOW_PILLS = ['Art', 'Antiques', 'Wine & Spirits']

const GAP_ROWS = [
  { label: 'Patek Philippe Nautilus', value: 92_000 },
  { label: 'Chanel 2.55 Flap (×3)', value: 21_600 },
  { label: 'Cartier Love Bracelet', value: 4_200 },
  { label: 'Vintage YSL Le Smoking', value: 8_800 },
]

export function TheGap() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <motion.section
      id="gap"
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={stagger(0.1)}
      className="bg-parchment px-6 py-32 text-onyx md:px-12 md:py-40"
    >
      <div className="mx-auto grid max-w-[1400px] gap-16 md:grid-cols-[5fr_4fr] md:gap-20">
        {/* LEFT */}
        <div>
          <motion.p
            variants={fadeUp}
            className="mb-8 font-syne text-micro uppercase tracking-[0.4em] text-gold-dim"
          >
            The Gap · 01
          </motion.p>

          <RevealText
            as="h2"
            className="mb-10 font-cormorant font-normal text-display-md text-onyx"
            emphasis={[
              { pattern: /^worth$/i, className: 'italic text-forest' },
              { pattern: /^insured$/i, className: 'italic text-forest' },
            ]}
          >
            {`The gap between what
things are worth and
what they're insured for
is enormous.`}
          </RevealText>

          <motion.p variants={fadeUp} className="mb-10 max-w-[52ch] font-cormorant text-body text-onyx/80">
            A Patek Philippe bought in 2019 for $30,000 is now worth $120,000. A Chanel 2.55 purchased
            five years ago has appreciated 92%. Most owners are still insured for the purchase price.
            When they file a claim, the shortfall is theirs to absorb — completely avoidably.
          </motion.p>

          <motion.blockquote
            variants={fadeUp}
            className="my-10 border-l-2 border-gold pl-7"
          >
            <p className="font-cormorant text-[26px] italic leading-relaxed text-forest">
              In China, the lack of a centralised pricing database forces platforms to rely on manual
              appraisal, increasing turnaround time and error rates.
            </p>
            <cite className="mt-3 block font-syne text-micro uppercase not-italic tracking-[0.25em] text-gold-dim">
              — BCG × Vestiaire Collective, 2025
            </cite>
          </motion.blockquote>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-2">
            {ACTIVE_PILLS.map((label) => (
              <Pill key={label} active>
                {label}
              </Pill>
            ))}
            {HOLLOW_PILLS.map((label) => (
              <Pill key={label}>{label}</Pill>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — dark card */}
        <motion.div
          variants={fadeUp}
          className="self-start bg-forest p-8 md:p-10"
          style={{ boxShadow: '0 0 0 1px rgba(201,168,76,0.08)' }}
        >
          <p className="mb-7 font-syne text-micro uppercase tracking-[0.3em] text-gold">
            Illustrative Coverage Gap — Single Collection
          </p>

          <dl className="flex flex-col">
            {GAP_ROWS.map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-4 border-b border-gold/15 py-4"
              >
                <dt className="font-syne text-[11px] uppercase tracking-[0.15em] text-sage">
                  {row.label}
                </dt>
                <dd className="font-cormorant text-[30px] font-semibold leading-none text-off-white">
                  <Counter to={row.value} prefix="$" />
                </dd>
              </div>
            ))}

            <div className="mt-2 flex items-baseline justify-between gap-4 border-t-2 border-gold/30 pt-5">
              <dt className="font-syne text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
                Total uninsured exposure
              </dt>
              <dd className="font-cormorant text-[44px] font-semibold leading-none text-gold">
                <Counter to={126_600} prefix="$" />
              </dd>
            </div>
          </dl>

          <p className="mt-6 font-cormorant text-caption italic text-sage-pale/60">
            Illustrative collection, current market valuations — actual gaps vary.
          </p>
        </motion.div>
      </div>
    </motion.section>
  )
}

function Pill({ children, active = false }: { children: React.ReactNode; active?: boolean }) {
  return (
    <span
      className={cn(
        'inline-block px-4 py-2 font-syne text-micro uppercase tracking-[0.2em]',
        active
          ? 'border border-forest bg-forest text-gold'
          : 'border border-forest/50 text-forest/70',
      )}
    >
      {children}
    </span>
  )
}
