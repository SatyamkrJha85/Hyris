import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/contexts/ThemeContext'
import PerformanceOptimizer from '@/components/PerformanceOptimizer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'HYRIS - Strategic Growth with Wit & Wisdom',
  description: 'From igniting startup visions to scaling SME operations and optimizing corporate strategies—we craft actionable plans with unconventional insights that drive measurable success.',
  keywords: 'business consulting, strategic growth, corporate events, public relations, corporate gifting, business advisory, startup consulting, SME growth, corporate strategy, event management, PR services',
  authors: [{ name: 'HYRIS Team' }],
  creator: 'HYRIS',
  publisher: 'HYRIS',
  robots: 'index, follow',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://hyris.com',
    title: 'HYRIS - Strategic Growth with Wit & Wisdom',
    description: 'From igniting startup visions to scaling SME operations and optimizing corporate strategies—we craft actionable plans with unconventional insights that drive measurable success.',
    siteName: 'HYRIS',
    images: [
      {
        url: '/logo.svg',
        width: 120,
        height: 40,
        alt: 'HYRIS Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HYRIS - Strategic Growth with Wit & Wisdom',
    description: 'From igniting startup visions to scaling SME operations and optimizing corporate strategies—we craft actionable plans with unconventional insights that drive measurable success.',
    creator: '@hyris',
    images: ['/logo.svg'],
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#3b82f6',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        <PerformanceOptimizer />
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}