'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/**
 * Custom cursor: a tiny gold dot that tracks the mouse exactly,
 * plus a larger ring that lags behind with a spring.
 *
 * Hover behaviour:
 *   [data-cursor="hover"]  → ring grows + brightens
 *   [data-cursor="cta"]    → ring fills gold at 20%
 *
 * Hidden on touch devices and when prefers-reduced-motion is set.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [variant, setVariant] = useState<'default' | 'hover' | 'cta'>('default')

  // Exact position for the dot.
  const dotX = useMotionValue(-100)
  const dotY = useMotionValue(-100)

  // Lagged position for the ring — softer, spring-driven.
  const ringX = useSpring(dotX, { stiffness: 150, damping: 20, mass: 0.6 })
  const ringY = useSpring(dotY, { stiffness: 150, damping: 20, mass: 0.6 })

  useEffect(() => {
    // Feature detection: fine pointer + not reduced-motion.
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return

    setEnabled(true)

    const onMove = (e: MouseEvent) => {
      dotX.set(e.clientX)
      dotY.set(e.clientY)
      if (!visible) setVisible(true)
    }

    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget) setVisible(false)
    }

    const onEnter = () => setVisible(true)

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return
      const hit = target.closest<HTMLElement>('[data-cursor]')
      if (!hit) {
        setVariant('default')
        return
      }
      const v = hit.dataset.cursor
      if (v === 'cta') setVariant('cta')
      else if (v === 'hover') setVariant('hover')
      else setVariant('default')
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    document.addEventListener('mouseleave', onOut)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseleave', onOut)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [dotX, dotY, visible])

  if (!enabled) return null

  const ringSize = variant === 'default' ? 32 : 52
  const ringOpacity = variant === 'default' ? 0.4 : 0.8
  const ringFill = variant === 'cta' ? 'rgba(201,168,76,0.2)' : 'transparent'

  return (
    <>
      {/* Dot — tracks exactly */}
      <motion.div
        aria-hidden
        style={{
          x: dotX,
          y: dotY,
          opacity: visible ? 1 : 0,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] -ml-[3px] -mt-[3px] h-[6px] w-[6px] mix-blend-difference"
      >
        <div className="h-full w-full bg-gold" />
      </motion.div>

      {/* Ring — lagged */}
      <motion.div
        aria-hidden
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          backgroundColor: ringFill,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 22 }}
        style={{
          x: ringX,
          y: ringY,
          marginLeft: -ringSize / 2,
          marginTop: -ringSize / 2,
          borderColor: `rgba(201, 168, 76, ${ringOpacity})`,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[9998] border"
      />
    </>
  )
}
