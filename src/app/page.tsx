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
import { services } from '@/lib/content';
export default function Home() {
  return (
    <>
      <Hero />
      <TrustRibbon />
      <AboutSection />
      <ServicesSection services={services} />
      <WhySection />
      <Experience />
      <VisitSteps />
      <FaqSection />
      <BookingCTA />
    </>
  );
}
