import {
  Hero,
  TrustRibbon,
  AboutSection,
  ServicesSection,
  CareApproach,
  FaqSection,
  FirstVisitGuide,
} from '@/components/Home';
import TreatmentExplorer from '@/components/TreatmentExplorer';
import { BookingCTA } from '@/components/Footer';
import { services } from '@/lib/content';
import { developer, siteName, siteUrl, socialImage } from '@/lib/seo';
import type { Metadata } from 'next';

const description =
  'Explore Lumora, an independent dental website concept with four service guides and a sample appointment experience. No real clinic or booking is offered.';

export const metadata: Metadata = {
  title: { absolute: 'Lumora Dental Clinic | Independent Dental Website Concept' },
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName,
    title: 'Lumora Dental Clinic | Independent Dental Website Concept',
    description,
    url: '/',
    images: [{ url: socialImage, alt: 'Lumora dental clinic concept treatment room' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lumora Dental Clinic | Independent Dental Website Concept',
    description,
    images: [socialImage],
  },
};

const conceptSchema = {
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name: `${siteName} website concept`,
  url: `${siteUrl}/`,
  description,
  image: `${siteUrl}${socialImage}`,
  creator: {
    '@type': 'Person',
    name: developer.name,
    url: developer.portfolioUrl,
  },
};
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(conceptSchema).replace(/</g, '\\u003c') }}
      />
      <Hero />
      <TrustRibbon />
      <AboutSection />
      <ServicesSection services={services} />
      <section className="home-guides container" aria-labelledby="home-guides-heading">
        <h2 id="home-guides-heading">Explore Lumora</h2>
        <TreatmentExplorer />
        <FirstVisitGuide />
        <CareApproach />
      </section>
      <FaqSection />
      <BookingCTA />
    </>
  );
}
