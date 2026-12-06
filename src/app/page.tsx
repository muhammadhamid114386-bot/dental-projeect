import {
  Hero,
  TrustRibbon,
  AboutSection,
  ServicesSection,
  WhySection,
  Experience,
  VisitSteps,
  FaqSection,
} from '@/components/Home';
import { BookingCTA } from '@/components/Footer';
import { getServices } from '@/lib/db';
export default function Home() {
  return (
    <>
      <Hero />
      <TrustRibbon />
      <AboutSection />
      <ServicesSection services={getServices()} />
      <WhySection />
      <Experience />
      <VisitSteps />
      <FaqSection />
      <BookingCTA />
    </>
  );
}
