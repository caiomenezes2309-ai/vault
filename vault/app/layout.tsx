import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Syne } from 'next/font/google'
import { Cursor } from '@/components/ui/Cursor'
import { ModalProvider } from '@/components/ui/ModalProvider'
import { AnalyticsBeacon } from '@/components/ui/AnalyticsBeacon'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://vaultcollection.ai'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Vault — Intelligence for Luxury Collections',
  description:
    'Know what your watches, jewellery, handbags, and antiques are worth today. Vault is the AI-powered platform that monitors your collection value and closes the insurance gap.',
  keywords: [
    'luxury collection',
    'watch insurance',
    'jewellery appraisal',
    'luxury valuation',
    'collection intelligence',
    'handbag insurance',
    'collectibles',
    'provenance',
  ],
  authors: [{ name: 'Vault' }],
  creator: 'Vault',
  publisher: 'Vault Collection Inc.',
  openGraph: {
    title: 'Vault — Intelligence for Luxury Collections',
    description:
      'The AI-powered platform for luxury collection valuation and insurance gap monitoring.',
    url: SITE_URL,
    siteName: 'Vault',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vault — Intelligence for Luxury Collections',
    description: 'Know what your collection is worth today.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
  },
  alternates: { canonical: SITE_URL },
  formatDetection: { telephone: false, address: false, email: false },
}

export const viewport: Viewport = {
  themeColor: '#1A2B1F',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${syne.variable}`}>
      <body>
        <a
          href="#hero-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:bg-gold focus:px-4 focus:py-2 focus:font-syne focus:text-micro focus:uppercase focus:tracking-[0.3em] focus:text-forest"
        >
          Skip to content
        </a>
        <ModalProvider>
          <Cursor />
          <AnalyticsBeacon />
          <div id="top">{children}</div>
        </ModalProvider>
      </body>
    </html>
  )
}
