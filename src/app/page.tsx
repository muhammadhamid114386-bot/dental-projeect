import { Plus } from 'lucide-react';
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
      <section className="home-guides container" aria-labelledby="home-guides-heading">
        <h2 id="home-guides-heading">Explore Lumora</h2>
        <details name="home-guides">
          <summary>
            <h3>
              Find the right treatment <Plus size={20} aria-hidden="true" />
            </h3>
          </summary>
          <TreatmentExplorer />
        </details>
        <details name="home-guides">
          <summary>
            <h3>
              Prepare for your first visit <Plus size={20} aria-hidden="true" />
            </h3>
          </summary>
          <VisitSteps />
          <FirstVisitGuide />
        </details>
        <details name="home-guides">
          <summary>
            <h3>
              Our approach to care <Plus size={20} aria-hidden="true" />
            </h3>
          </summary>
          <WhySection />
          <Experience />
        </details>
      </section>
      <FaqSection />
      <BookingCTA />
    </>
  );
}
