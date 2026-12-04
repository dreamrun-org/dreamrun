import type { Metadata } from 'next';
import '@fontsource/nunito/latin-400.css';
import '@fontsource/nunito/latin-600.css';
import '@fontsource/nunito/latin-700.css';
import '@fontsource/nunito/latin-800.css';
import '@fontsource/nunito/latin-900.css';
import './globals.css';
import './github.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { LanguageProvider, Translation } from '@/components/Language';
import { SITE_URL } from '@/lib/site';
import { SITE_NAME } from '@/config/site';

const TITEL = `${SITE_NAME} – Community für lokale KI-Stacks`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITEL, template: `%s · ${SITE_NAME}` },
  description: 'Kuratierte KI-Stacks für den eigenen Rechner: Code, Modell, Hardware-Bedarf, Prüfbericht und Startskript an einem Ort.',
  applicationName: SITE_NAME,
  icons: {
    icon: [
      { url: '/icon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-180.png', sizes: '180x180', type: 'image/png' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'de_DE',
    title: TITEL,
    description: 'Code, Modell, Hardware-Bedarf und Startskript pro Stack – lokal, nachvollziehbar, direkt startbar.',
    url: '/',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: ':Dreamrun – Community für lokale KI-Stacks' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: 'Community für lokale KI-Stacks.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {return <html lang="de"><body><LanguageProvider><a className="skip-link" href="#inhalt"><Translation de="Zum Inhalt springen" en="Skip to content"/></a><Header/><main id="inhalt">{children}</main><Footer/></LanguageProvider></body></html>}
