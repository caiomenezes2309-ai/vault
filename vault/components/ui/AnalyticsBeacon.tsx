'use client'

import { useEffect } from 'react'
import { track } from '@/lib/track'

/**
 * Tracks a single page_view event on mount. Mounted once inside the root layout.
 * Kept as its own client component so the rest of layout.tsx can stay server-side.
 */
export function AnalyticsBeacon() {
  useEffect(() => {
    track({ event: 'page_view', section: 'homepage' })
  }, [])
  return null
}
