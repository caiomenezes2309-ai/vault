'use client'

import { cn } from '@/lib/utils'

interface GrainOverlayProps {
  opacity?: number
  className?: string
}

/**
 * Inline SVG grain. feTurbulence + feColorMatrix gives us a cheap
 * procedural noise that scales with any viewport without a raster asset.
 */
export function GrainOverlay({ opacity = 0.03, className }: GrainOverlayProps) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 mix-blend-overlay',
        className,
      )}
      style={{ opacity }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
        className="h-full w-full"
      >
        <filter id="vault-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.6" />
          </feComponentTransfer>
        </filter>
        <rect width="100%" height="100%" filter="url(#vault-grain)" />
      </svg>
    </div>
  )
}
