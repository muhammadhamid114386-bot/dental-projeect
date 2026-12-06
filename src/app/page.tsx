import {
  Hero,
  TrustRibbon,
  AboutSection,
  ServicesSection,
  WhySection,
  Experience,
  VisitSteps,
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
      <TreatmentExplorer />
      <WhySection />
      <Experience />
      <VisitSteps />
      <FirstVisitGuide />
      <FaqSection />
      <BookingCTA />
    </>
  );
}
