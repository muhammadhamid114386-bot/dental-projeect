import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import './editorial.css';
import './responsive.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import { services } from '@/lib/content';
const jakarta = localFont({
  src: '../../public/fonts/plus-jakarta-sans-latin-variable.woff2',
  variable: '--font-jakarta',
  display: 'swap',
  weight: '200 800',
  fallback: ['Arial'],
  adjustFontFallback: 'Arial',
});
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : 'http://127.0.0.1:3000'),
  ),
  title: {
    default: 'Lumora Dental Clinic | Thoughtful care. Brighter smiles.',
    template: '%s | Lumora Dental Clinic',
  },
  description:
    'Explore the Lumora Dental Clinic concept, discover dental services and request an appointment.',
  robots: { index: false, follow: false },
  openGraph: {
    title: 'Lumora Dental Clinic',
    description: 'Thoughtful care. Brighter smiles.',
    images: ['/assets/lumora/clinic-featured.webp'],
  },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable} data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="site-header-wrap">
          <Header services={services} phone="" />
        </div>
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
