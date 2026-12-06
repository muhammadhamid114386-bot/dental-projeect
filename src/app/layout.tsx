import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import { getServices, getSettings, isDemo } from '@/lib/db';
const jakarta = localFont({
  src: '../../public/fonts/plus-jakarta-sans-latin-variable.woff2',
  variable: '--font-jakarta',
  display: 'swap',
  weight: '200 800',
  fallback: ['Arial'],
  adjustFontFallback: 'Arial',
});
export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'Lumora Dental Clinic | Thoughtful care. Brighter smiles.',
    template: '%s | Lumora Dental Clinic',
  },
  description:
    'Explore the Lumora Dental Clinic concept, discover dental services and request an appointment.',
  robots:
    process.env.DEMO_MODE !== 'false'
      ? { index: false, follow: false }
      : { index: true, follow: true },
  openGraph: {
    title: 'Lumora Dental Clinic',
    description: 'Thoughtful care. Brighter smiles.',
    images: ['/assets/lumora/clinic-featured.webp'],
  },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = getSettings();
  return (
    <html lang="en" className={jakarta.variable}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="site-header-wrap">
          <Header services={getServices()} phone={settings.phone} />
        </div>
        <main id="main">{children}</main>
        <Footer settings={settings} demo={isDemo()} />
        <Motion />
      </body>
    </html>
  );
}
