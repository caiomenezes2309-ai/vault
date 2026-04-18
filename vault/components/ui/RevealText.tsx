'use client'

import { useRef } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'
import { cn } from '@/lib/utils'

interface RevealTextProps {
  children: string
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'div' | 'span'
  className?: string
  /** Per-word stagger (seconds). */
  stagger?: number
  /** Initial delay before the first word (seconds). */
  delay?: number
  /** How much of the element must be visible before triggering. */
  threshold?: number
  /** Nodes that should render as emphasised spans — useful for italic/gold runs. */
  emphasis?: { pattern: string | RegExp; className: string }[]
}

const wordVariants: Variants = {
  hidden: { opacity: 0, y: '0.55em', filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
  },
}

/**
 * Splits children into words and animates each one with a stagger.
 * Preserves line breaks (use \n in source text).
 *
 * Pass an `emphasis` array to apply custom classes to matched fragments
 * — e.g. italic + gold for parts of the headline.
 */
export function RevealText({
  children,
  as: Tag = 'h2',
  className,
  stagger = 0.04,
  delay = 0,
  threshold = 0.2,
  emphasis,
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: threshold })

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
  }

  // Split the string into line → word tokens.
  const lines = children.split('\n')

  // Helper: resolve emphasis class for a given word.
  const classOf = (word: string): string | undefined => {
    if (!emphasis) return undefined
    for (const rule of emphasis) {
      if (typeof rule.pattern === 'string') {
        if (word.toLowerCase().includes(rule.pattern.toLowerCase())) return rule.className
      } else {
        if (rule.pattern.test(word)) return rule.className
      }
    }
    return undefined
  }

  const MotionTag = motion[Tag as keyof typeof motion] as typeof motion.h2

  return (
    <MotionTag
      ref={ref as React.RefObject<HTMLHeadingElement>}
      className={cn(className)}
      variants={container}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
    >
      {lines.map((line, li) => (
        <span key={li} className="block">
          {line.split(/(\s+)/).map((token, ti) => {
            if (/^\s+$/.test(token)) return <span key={ti}>{token}</span>
            const extra = classOf(token)
            return (
              <span key={ti} className="inline-block overflow-hidden align-baseline">
                <motion.span
                  variants={wordVariants}
                  className={cn('inline-block', extra)}
                >
                  {token}
                </motion.span>
              </span>
            )
          })}
        </span>
      ))}
    </MotionTag>
  )
}
