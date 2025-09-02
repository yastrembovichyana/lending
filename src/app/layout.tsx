import type { Metadata, Viewport } from 'next';
import '../styles/globals.css';
import BackgroundImage from '@/components/BackgroundImage';
import Analytics from '@/components/Analytics';
import PageView from '@/components/PageView';

export const metadata: Metadata = {
  metadataBase: new URL('https://whereismain.ru'),
  title: 'whereismain — мои боты и проекты',
  description:
    'Личный зоопарк сервисов: от анонимных вопросов до психо-карточек и рандомных штук для чатов.',
  openGraph: {
    title: 'whereismain — мои боты и проекты',
    description:
      'Личный зоопарк сервисов: от анонимных вопросов до психо-карточек и рандомных штук для чатов.',
    url: 'https://whereismain.ru',
    siteName: 'whereismain',
    images: [{ url: '/og-cover.png', width: 1200, height: 630 }],
    locale: 'ru_RU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'whereismain — мои боты и проекты',
    description:
      'Личный зоопарк сервисов: от анонимных вопросов до психо-карточек и рандомных штук для чатов.',
    images: ['/og-cover.png'],
  },
  robots: { index: true, follow: true },
  manifest: '/manifest.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#00ffe1',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'whereismain — мои боты и проекты',
    url: 'https://whereismain.ru',
    hasPart: [
      { '@type': 'SoftwareApplication', name: 'SilentAskAnon', url: 'https://t.me/SilentAskAnon_bot' },
      { '@type': 'SoftwareApplication', name: 'Life Balance Bot', url: 'https://t.me/Balance_LifeBot' },
      { '@type': 'SoftwareApplication', name: 'Taissiyacurverbot', url: 'https://t.me/taissiya_curver_bot' },
      { '@type': 'SoftwareApplication', name: 'Shutter Counter Bot', url: 'https://t.me/Where_is_main' },
      { '@type': 'WebSite', name: '@Where_is_main', url: 'https://t.me/Where_is_main' },
    ],
  } as const;
  return (
    <html lang="ru">
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text)] antialiased">
        <BackgroundImage />
        <Analytics />
        <PageView />
        {children}
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
