import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#1A2B1F',
          mid: '#243527',
          lo: '#2E4235',
        },
        moss: '#3B5343',
        sage: {
          DEFAULT: '#7A9E82',
          pale: '#B8CFBA',
        },
        parchment: '#F0EAD6',
        cream: '#FAF7F0',
        gold: {
          DEFAULT: '#C9A84C',
          dim: '#967831',
          pale: '#EDD98A',
        },
        onyx: '#0E0E0B',
        ink: '#1C1C17',
        warm: {
          gray: '#8C8678',
          light: '#C4BDB0',
        },
        'off-white': '#FDFCF8',
        flaw: {
          red: '#B03030',
          amber: '#B07020',
        },
        'green-ans': '#2E5A34',
      },
      fontFamily: {
        cormorant: ['var(--font-cormorant)', 'Cormorant Garamond', 'Georgia', 'serif'],
        syne: ['var(--font-syne)', 'Syne', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(72px, 11vw, 160px)', { lineHeight: '0.90', letterSpacing: '-0.03em' }],
        'display-lg': ['clamp(52px, 7vw, 96px)',   { lineHeight: '0.95', letterSpacing: '-0.025em' }],
        'display-md': ['clamp(36px, 5vw, 68px)',   { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-sm': ['clamp(28px, 3.5vw, 44px)', { lineHeight: '1.1',  letterSpacing: '-0.015em' }],
        'body-lg':    ['20px', { lineHeight: '1.75' }],
        'body':       ['17px', { lineHeight: '1.7' }],
        'body-sm':    ['15px', { lineHeight: '1.65' }],
        'caption':    ['13px', { lineHeight: '1.5' }],
        'label':      ['11px', { lineHeight: '1',  letterSpacing: '0.2em' }],
        'micro':      ['9px',  { lineHeight: '1',  letterSpacing: '0.35em' }],
      },
      borderRadius: {
        none: '0',
        DEFAULT: '0',
        sm: '0',
        md: '0',
        lg: '0',
        xl: '0',
        '2xl': '0',
        '3xl': '0',
        full: '0',
      },
      spacing: {
        '18': '4.5rem',
      },
      screens: {
        'xs': '480px',
      },
    },
  },
  plugins: [],
}

export default config
