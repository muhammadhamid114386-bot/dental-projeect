import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import './editorial.css';
import './responsive.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import { services } from '@/lib/content';
import { siteName, siteUrl, socialImage } from '@/lib/seo';
const jakarta = localFont({
  src: '../../public/fonts/plus-jakarta-sans-latin-variable.woff2',
  variable: '--font-jakarta',
  display: 'swap',
  weight: '200 800',
  fallback: ['Arial'],
  adjustFontFallback: 'Arial',
});
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Lumora Dental Clinic | Independent Dental Website Concept',
    template: `%s | ${siteName}`,
  },
  description:
    'Explore Lumora, an independent dental website concept with four service guides and a sample appointment experience. No real clinic or booking is offered.',
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    siteName,
    title: 'Lumora Dental Clinic | Independent Dental Website Concept',
    description: 'An independent dental website concept with treatment guides and a sample appointment experience.',
    images: [socialImage],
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
