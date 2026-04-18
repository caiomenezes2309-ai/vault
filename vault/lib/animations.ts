import type { Variants } from 'framer-motion'

// Signature easing — custom cubic bezier for elegant deceleration.
export const EASE = [0.16, 1, 0.3, 1] as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE },
  },
}

export const stagger = (delay = 0.08): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: delay } },
})

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.2, ease: EASE } },
}

export const lineGrow: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.8, ease: EASE },
  },
}

// Spring config used for number counters.
export const counterSpring = {
  stiffness: 50,
  damping: 20,
  mass: 1,
}

export const counterConfig = {
  duration: 2,
  ease: EASE,
}
