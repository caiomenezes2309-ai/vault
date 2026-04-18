import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Vault — Intelligence for Luxury Collections'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px',
          background:
            'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(201,168,76,0.14), transparent 60%), #1A2B1F',
          fontFamily: 'Georgia, serif',
          position: 'relative',
        }}
      >
        {/* Ghost wordmark */}
        <div
          style={{
            position: 'absolute',
            bottom: '-120px',
            right: '-40px',
            fontSize: '420px',
            color: 'rgba(201,168,76,0.05)',
            fontWeight: 300,
            letterSpacing: '-18px',
            lineHeight: 1,
            display: 'flex',
          }}
        >
          VAULT
        </div>

        {/* Top */}
        <div style={{ display: 'flex', flexDirection: 'column', zIndex: 1 }}>
          <div
            style={{
              fontSize: '18px',
              color: '#C9A84C',
              letterSpacing: '6px',
              fontFamily: 'ui-sans-serif, system-ui, sans-serif',
              fontWeight: 600,
              textTransform: 'uppercase',
              marginBottom: '100px',
              display: 'flex',
            }}
          >
            Collection Intelligence · Seed 2026
          </div>
          <div
            style={{
              fontSize: '170px',
              color: '#FDFCF8',
              fontWeight: 300,
              letterSpacing: '-6px',
              lineHeight: 0.9,
              display: 'flex',
            }}
          >
            VAULT
          </div>
          <div
            style={{
              fontSize: '38px',
              color: '#B8CFBA',
              fontStyle: 'italic',
              fontWeight: 400,
              marginTop: '40px',
              lineHeight: 1.2,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span>Know what your collection</span>
            <span>is worth today.</span>
          </div>
        </div>

        {/* Bottom rule + stats */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            borderTop: '1px solid rgba(201,168,76,0.25)',
            paddingTop: '24px',
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '15px',
              color: '#7A9E82',
              fontFamily: 'ui-sans-serif, system-ui, sans-serif',
              letterSpacing: '3px',
              fontWeight: 600,
              textTransform: 'uppercase',
            }}
          >
            <span>$360B Market</span>
            <span>14 Insurer Partners</span>
            <span>Zero cross-category platforms</span>
          </div>
        </div>
      </div>
    ),
    { ...size },
  )
}
