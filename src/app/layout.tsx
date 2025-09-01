import type { Metadata, Viewport } from 'next'
import './globals.css'
import Analytics from '@/components/Analytics'

export const metadata: Metadata = {
  metadataBase: new URL('https://whereismain.ru'),
  title: 'WhereIsMain - Инновационные Telegram боты',
  description: 'Создаю умные решения для общения, психологии, развлечений и профессиональных задач. SilentAskAnon, Life Balance Bot, Taissiya Curver Bot и другие.',
  keywords: 'Telegram боты, анонимные вопросы, психология, юмор, фотография, WhereIsMain',
  authors: [{ name: 'WhereIsMain' }],
  creator: 'WhereIsMain',
  openGraph: {
    title: 'WhereIsMain - Инновационные Telegram боты',
    description: 'Создаю умные решения для общения, психологии, развлечений и профессиональных задач',
    url: 'https://whereismain.ru',
    siteName: 'WhereIsMain',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'WhereIsMain - Telegram боты',
      },
    ],
    locale: 'ru_RU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WhereIsMain - Инновационные Telegram боты',
    description: 'Создаю умные решения для общения, психологии, развлечений и профессиональных задач',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
  manifest: '/manifest.json',
}

export const viewport: Viewport = {
  themeColor: '#a855f7',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
