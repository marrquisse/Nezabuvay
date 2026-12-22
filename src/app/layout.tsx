import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '@fontsource-variable/literata/opsz.css';
import '@fontsource-variable/literata/opsz-italic.css';
import '@fontsource-variable/commissioner/flar.css';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ButtonLight, ScrollProgress, SceneObserver } from '@/components/motion';

/* Martina Script C — the client's calligraphic face and the identity of the site, served locally from the unchanged TTF;
   set large over photographs and mist, never for information. Its commercial web licence is not yet confirmed. */
const script = localFont({
  src: './fonts/martina-script-c.ttf',
  variable: '--font-script',
  display: 'swap',
  fallback: ['Literata Variable', 'serif'],
});

export const siteOrigin = process.env.SITE_URL ?? 'http://localhost:3000';
export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: 'NEZABUVAY — Ритуальні послуги у Василькові', template: '%s · NEZABUVAY' },
  description: 'Цілодобова допомога у Василькові. Організація поховання й кремації, реставрація фотографій та друк портретів.',
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website', locale: 'uk_UA', siteName: 'NEZABUVAY',
    title: 'NEZABUVAY — Ритуальні послуги у Василькові',
    description: 'Допоможемо з першими кроками й організацією прощання. Працюємо цілодобово.',
    images: ['/images/angel-pantheon.webp'],
  },
};
export const viewport: Viewport = { themeColor: '#f5f4f0' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="uk" data-scroll-behavior="smooth" className={script.variable}><body>
    <a href="#main" className="skip">Перейти до вмісту</a>
    <Header/>
    <main id="main" tabIndex={-1}>{children}</main>
    <Footer/>
    <ScrollProgress/>
    <SceneObserver/>
    <ButtonLight/>
  </body></html>;
}
