'use client'

/**
 * Client-side analytics helper.
 * Fire-and-forget. Never blocks, never surfaces errors.
 */

type AnalyticsPayload = {
  event: 'page_view' | 'cta_click' | 'section_view' | 'form_submit'
  section?: string
  metadata?: Record<string, unknown>
}

export function track(payload: AnalyticsPayload): void {
  if (typeof window === 'undefined') return
  try {
    const body = JSON.stringify(payload)
    // Prefer sendBeacon — survives page unload and never blocks.
    if ('sendBeacon' in navigator) {
      const blob = new Blob([body], { type: 'application/json' })
      navigator.sendBeacon('/api/analytics', blob)
      return
    }
    // Fallback to fetch with keepalive.
    void fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => null)
  } catch {
    // Silent failure — analytics must never break the page.
  }
}
