'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { Counter } from '@/components/ui/Counter'
import { RevealText } from '@/components/ui/RevealText'
import { fadeUp, stagger } from '@/lib/animations'

const STREAMS = [
  {
    tag: 'SaaS',
    name: 'Collector Subscription',
    price: '$14–$29 / month',
    body:
      'Free tier: 3 items. Pro $14/mo: unlimited items, daily market updates, gap alerts across all categories. Vault+ $29/mo: AI appraisal reports + insurer matching. Annual lock-in drives churn below 8%.',
  },
  {
    tag: 'Referral',
    name: 'Insurer Referral Fees',
    price: '$180–$400 / policy',
    body:
      'When a Vault user activates coverage via one of our 14 partner insurers, Vault earns a referral fee. Zero underwriting risk. Pure margin.',
  },
  {
    tag: 'B2B Data',
    name: 'Insurer Intelligence',
    price: '$2K–$8K / month',
    body:
      'Aggregated, anonymised collection data for underwriting models. Year 3 unlock. At scale, Vault holds the most accurate cross-category luxury valuation corpus ever assembled.',
  },
]

export function BusinessModel() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <motion.section
      id="model"
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={stagger(0.08)}
      className="bg-forest-mid px-6 py-32 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-[1400px]">
        <motion.p
          variants={fadeUp}
          className="mb-12 font-syne text-micro uppercase tracking-[0.4em] text-gold"
        >
          Business Model · 03
        </motion.p>

        <RevealText
          as="h2"
          className="mb-20 max-w-[22ch] font-cormorant font-light text-display-md text-off-white"
          emphasis={[
            { pattern: /^Get$/i, className: 'italic text-gold' },
            { pattern: /^paid$/i, className: 'italic text-gold' },
            { pattern: /^by$/i, className: 'italic text-gold' },
            { pattern: /^insurers[.,]?$/i, className: 'italic text-gold' },
          ]}
        >
          {`Sell to collectors. Get paid by insurers. Data compounds both.`}
        </RevealText>

        {/* Three streams */}
        <motion.div
          variants={stagger(0.1)}
          className="mb-20 grid grid-cols-1 border border-gold/15 md:grid-cols-3"
        >
          {STREAMS.map(({ tag, name, price, body }, i) => (
            <motion.article
              key={tag}
              variants={fadeUp}
              className={[
                'flex flex-col p-8 md:p-10',
                i < STREAMS.length - 1 ? 'border-b border-gold/15 md:border-b-0 md:border-r' : '',
              ].join(' ')}
            >
              <p className="mb-4 font-syne text-micro uppercase tracking-[0.3em] text-sage">
                {tag}
              </p>
              <h3 className="mb-2 font-cormorant text-[22px] font-semibold text-off-white">
                {name}
              </h3>
              <p className="mb-5 font-cormorant text-[28px] font-light italic leading-tight text-gold">
                {price}
              </p>
              <p className="font-cormorant text-body-sm leading-relaxed text-sage-pale/70">
                {body}
              </p>
            </motion.article>
          ))}
        </motion.div>

        {/* Economics strip */}
        <motion.div
          variants={stagger(0.08)}
          className="grid grid-cols-2 gap-y-12 border-t border-gold/15 pt-12 md:grid-cols-4"
        >
          <Metric value={<Counter to={26} prefix="$" />} label="Blended ARPU / month" />
          <Metric value={<Counter to={78} suffix="%" />} label="Gross margin" />
          <Metric value={<Counter to={18} prefix="$" />} label="Estimated CAC" />
          <Metric value={<span>&lt;1mo</span>} label="CAC payback period" />
        </motion.div>
      </div>
    </motion.section>
  )
}

function Metric({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <motion.div variants={fadeUp} className="flex flex-col gap-2">
      <span className="font-cormorant text-[44px] font-semibold leading-none text-gold">
        {value}
      </span>
      <span className="font-syne text-micro uppercase tracking-[0.2em] text-sage">{label}</span>
    </motion.div>
  )
}
