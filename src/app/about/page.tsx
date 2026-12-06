import { PageHeading } from '@/components/ui';
import { AboutSection, WhySection, Experience } from '@/components/Home';
import { BookingCTA } from '@/components/Footer';
export const metadata = { title: 'About Us' };
export default function About() {
  return (
    <div className="inner-page">
      <div className="container">
        <PageHeading
          eyebrow="Welcome to Lumora"
          title="Thoughtful care. Brighter smiles."
          description="A vision for modern dental care that puts comfort, clarity and personal attention first."
        />
      </div>
      <AboutSection />
      <WhySection />
      <Experience />
      <div style={{ height: 65 }} />
      <BookingCTA />
    </div>
  );
}
