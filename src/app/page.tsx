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
export default function Home() {
  return (
    <>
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
