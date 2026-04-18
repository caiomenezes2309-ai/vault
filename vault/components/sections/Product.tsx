'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { RevealText } from '@/components/ui/RevealText'
import { fadeUp, stagger } from '@/lib/animations'

const STEPS = [
  {
    num: '01',
    name: 'IDENTIFY',
    tagline: 'Scan & recognise.',
    body:
      'Photograph any luxury object. Computer vision identifies category, brand, reference, and sub-variant. Pre-fills condition fields. 30 seconds per item. Works offline.',
    badge: 'Computer Vision · CV Model',
  },
  {
    num: '02',
    name: 'VALUE',
    tagline: 'Live market price.',
    body:
      'Real-time secondary market data across Chrono24, Vestiaire, 1stDibs, Christie\'s, Sotheby\'s, WorthPoint, and specialist auction results. Asking price vs. sold price — both.',
    badge: 'Multi-source · Sold Price Only',
  },
  {
    num: '03',
    name: 'PROTECT',
    tagline: 'Gap alert & report.',
    body:
      'When market value diverges from your insured value by a set threshold, Vault alerts you. One tap generates an AI appraisal document accepted by 14 specialist insurers.',
    badge: 'Insurer-Accepted · 14 Partners',
  },
  {
    num: '04',
    name: 'PRESERVE',
    tagline: 'Permanent record.',
    body:
      'Digital provenance passport attached to each object. Transfers on resale — and increases secondary market value automatically.',
    badge: 'Provenance · Transfers on Sale',
  },
] as const

export function Product() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <motion.section
      id="product"
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={stagger(0.08)}
      className="bg-forest px-6 py-32 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-[1400px]">
        <motion.p
          variants={fadeUp}
          className="mb-12 font-syne text-micro uppercase tracking-[0.4em] text-gold"
        >
          The Product · 02
        </motion.p>

        {/* Header grid */}
        <div className="mb-16 grid gap-12 md:grid-cols-2 md:gap-20">
          <RevealText
            as="h2"
            className="font-cormorant font-light text-display-md text-off-white"
            emphasis={[
              { pattern: /^worth$/i, className: 'italic text-gold' },
              { pattern: /^today[.,]?$/i, className: 'italic text-gold' },
            ]}
          >
            {`Vault knows what your collection is worth today.
Not when you bought it.`}
          </RevealText>

          <motion.div variants={fadeUp} className="md:pt-4">
            <div className="mb-6 h-px w-full bg-gold/20" />
            <p className="max-w-[52ch] font-cormorant text-body-lg leading-relaxed text-sage-pale/80">
              Four modules, one unified platform. Scan anything, track everything, close every
              coverage gap, generate documentation that insurers accept.
            </p>
          </motion.div>
        </div>

        {/* Four steps */}
        <motion.div
          variants={stagger(0.08)}
          className="grid grid-cols-1 border border-gold/15 md:grid-cols-2 xl:grid-cols-4"
        >
          {STEPS.map(({ num, name, tagline, body, badge }, i) => (
            <motion.div
              key={num}
              variants={fadeUp}
              className={[
                'flex flex-col p-8 md:p-10',
                // Mobile: bottom border on all but last
                i < STEPS.length - 1 ? 'border-b border-gold/15 md:border-b' : '',
                // 2-col: right border on evens
                i % 2 === 0 ? 'md:border-r md:border-gold/15' : '',
                // 4-col: right border on all but last
                i < STEPS.length - 1 ? 'xl:border-r xl:border-gold/15' : '',
                i < 2 ? 'md:border-b md:border-gold/15' : '',
                'xl:border-b-0',
              ].join(' ')}
            >
              <p className="mb-8 font-syne text-micro uppercase tracking-[0.3em] text-gold/60">
                {num} — <span className="text-gold">{name}</span> / {tagline}
              </p>
              <h3 className="mb-4 font-cormorant text-[24px] font-semibold text-off-white">
                {tagline}
              </h3>
              <p className="mb-8 flex-1 font-cormorant text-body-sm leading-relaxed text-sage-pale/70">
                {body}
              </p>
              <span className="w-fit border border-gold/30 bg-gold/10 px-3 py-[5px] font-syne text-[9px] uppercase tracking-[0.2em] text-gold">
                {badge}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}
