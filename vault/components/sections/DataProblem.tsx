'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { Watch, Gem, ShoppingBag, Shirt } from 'lucide-react'
import { Counter } from '@/components/ui/Counter'
import { RevealText } from '@/components/ui/RevealText'
import { fadeUp, stagger } from '@/lib/animations'

type Card = {
  num: string
  Icon: typeof Watch
  name: string
  problem: string
  stat: { to: number; prefix?: string; suffix?: string; label: string }
}

const CARDS: Card[] = [
  {
    num: '01',
    Icon: Watch,
    name: 'Watches',
    problem:
      'The most data-rich category — yet pricing only covers ~140 models across 14 brands. 29,000 references exist. The long tail is blind.',
    stat: { to: 29, suffix: 'K', label: 'References. 140 tracked.' },
  },
  {
    num: '02',
    Icon: Gem,
    name: 'Jewellery',
    problem:
      'Gemstone grading is siloed per lab. No single database links cut, clarity, carat, and provenance to live secondary market prices.',
    stat: { to: 45, suffix: '%', label: 'Of appraisals are insurance-driven' },
  },
  {
    num: '03',
    Icon: ShoppingBag,
    name: 'Handbags',
    problem:
      'A Birkin in togo leather versus box calf can differ by $40K. Most databases collapse sub-references into one price point.',
    stat: { to: 40, prefix: '$', suffix: 'K', label: 'Variance within one reference' },
  },
  {
    num: '04',
    Icon: Shirt,
    name: 'Vintage',
    problem:
      'No machine-readable pricing corpus exists at scale. Condition, provenance, and cultural moment interact unpredictably.',
    stat: { to: 0, prefix: '~$', label: 'Structured price data at scale' },
  },
]

export function DataProblem() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={stagger(0.08)}
      className="bg-ink px-6 py-32 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-[1400px]">
        <motion.p
          variants={fadeUp}
          className="mb-12 font-syne text-micro uppercase tracking-[0.4em] text-gold"
        >
          The Data Problem
        </motion.p>

        <RevealText
          as="h2"
          className="mb-16 max-w-[22ch] font-cormorant font-light text-display-md text-off-white"
          emphasis={[
            { pattern: /^unique$/i, className: 'italic text-gold' },
            { pattern: /^data$/i, className: 'italic text-gold' },
            { pattern: /^failure[.,]?$/i, className: 'italic text-gold' },
          ]}
        >
          {`Each luxury category has a unique data failure.
None of them have been solved together.`}
        </RevealText>

        <motion.div
          variants={stagger(0.1)}
          className="grid grid-cols-1 border-t border-white/10 md:grid-cols-2 xl:grid-cols-4"
        >
          {CARDS.map(({ num, Icon, name, problem, stat }, i) => (
            <motion.article
              key={num}
              variants={fadeUp}
              className={[
                'flex flex-col border-white/10 p-8 md:p-10',
                'border-b',
                i % 2 === 0 ? 'md:border-r' : '',
                'xl:border-r',
                i === CARDS.length - 1 ? 'xl:border-r-0' : '',
              ].join(' ')}
            >
              <p className="mb-5 font-syne text-micro uppercase tracking-[0.3em] text-gold/60">
                {num}
              </p>
              <div className="mb-6 inline-flex">
                <Icon
                  className="h-7 w-7 text-gold"
                  strokeWidth={1.2}
                  aria-hidden
                />
              </div>
              <h3 className="mb-4 font-syne text-label uppercase tracking-[0.25em] text-off-white">
                {name}
              </h3>
              <p className="mb-10 flex-1 font-cormorant text-body-sm italic leading-relaxed text-warm-light">
                {problem}
              </p>
              <div>
                <p className="font-cormorant text-[48px] font-semibold leading-none text-gold">
                  <Counter
                    to={stat.to}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </p>
                <p className="mt-2 font-syne text-micro uppercase tracking-[0.2em] text-sage">
                  {stat.label}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}
