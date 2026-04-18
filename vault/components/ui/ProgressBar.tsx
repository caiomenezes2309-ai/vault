'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ProgressBarProps {
  /** Fill percentage 0–100. */
  value: number
  /** Bar track colour (Tailwind bg-* class). */
  trackClassName?: string
  /** Fill colour (Tailwind bg-* class). */
  fillClassName?: string
  className?: string
  /** Animation delay in seconds. */
  delay?: number
}

export function ProgressBar({
  value,
  trackClassName = 'bg-black/8',
  fillClassName = 'bg-forest',
  className,
  delay = 0,
}: ProgressBarProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const pct = Math.max(0, Math.min(100, value))

  return (
    <div ref={ref} className={cn('relative h-[2px] w-full overflow-hidden', trackClassName, className)}>
      <motion.div
        className={cn('absolute left-0 top-0 h-full', fillClassName)}
        initial={{ width: 0 }}
        animate={{ width: inView ? `${pct}%` : 0 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay }}
      />
    </div>
  )
}
