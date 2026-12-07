import type { Metadata } from 'next'
import './globals.css'
import SmoothScroll from '@/components/SmoothScroll'
import LoadingScreen from '@/components/LoadingScreen'

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Te Pishat Restaurant | Restorant familjar në Novolan, Vushtrri',
  description:
    'Restaurant familjar, me çmimet më konkurruese dhe specialitete të përgatitura me shumë përkushtim. Nën hijen e pishave në Novolan, Vushtrri.',
  openGraph: {
    title: 'Te Pishat Restaurant',
    description: 'Restorant familjar nën hijen e pishave — Novolan, Vushtrri, Kosovë.',
    images: ['/img/logo-full.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sq" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-forest-900 text-[#F3EEE3] overflow-x-hidden">
        <LoadingScreen />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  )
}
