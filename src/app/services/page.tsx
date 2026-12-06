import { PageHeading } from '@/components/ui';
import { ServiceCards, FaqSection } from '@/components/Home';
import { BookingCTA } from '@/components/Footer';
import { getServices } from '@/lib/db';
export const metadata = { title: 'Our Services' };
export default function Services() {
  return (
    <div className="inner-page">
      <div className="container">
        <PageHeading
          eyebrow="Our services"
          title="Care for every kind of smile."
          description="Explore our treatment concepts and find a starting point for your conversation with the team."
        />
        <ServiceCards services={getServices()} />
        <p className="notice">
          Service availability and individual suitability will be verified by the clinic.
          Information here is an introduction, not personalized dental advice.
        </p>
      </div>
      <div style={{ height: 45 }} />
      <FaqSection />
      <BookingCTA />
    </div>
  );
}
