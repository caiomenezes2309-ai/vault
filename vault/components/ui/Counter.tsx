'use client'

import { useEffect, useRef } from 'react'
import { useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { motion } from 'framer-motion'

interface CounterProps {
  to: number
  format?: (n: number) => string
  prefix?: string
  suffix?: string
  className?: string
  /** Trigger threshold — how much of the element is visible before animating. */
  threshold?: number
  /** Fixed decimal places for default format. */
  decimals?: number
}

/**
 * Animated number counter. Uses a spring so the motion feels organic —
 * not a linear tween.  Fires once when it first enters view.
 */
export function Counter({
  to,
  format,
  prefix = '',
  suffix = '',
  className,
  threshold = 0.4,
  decimals = 0,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: threshold })

  const value = useMotionValue(0)
  const spring = useSpring(value, { stiffness: 50, damping: 20, mass: 1 })

  const display = useTransform(spring, (latest) => {
    if (format) return format(latest)
    const n = decimals > 0 ? latest.toFixed(decimals) : Math.round(latest).toLocaleString('en-US')
    return `${prefix}${n}${suffix}`
  })

  useEffect(() => {
    if (inView) value.set(to)
  }, [inView, to, value])

  return (
    <motion.span ref={ref} className={className}>
      {display}
    </motion.span>
  )
}
