import { Suspense } from 'react';
import BookingWizard from '@/components/BookingWizard';
import { EditorialHero, EditorialQuestions, TextLink } from '@/components/Interior';
import { services } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(
  'Appointment Preview',
  'Try a four-step Lumora appointment demo with sample dates and times. No real appointment is booked or saved.',
  '/book/',
);

export default function Book() {
  return (
    <div className="editorial-page">
      <EditorialHero
        current="Book Appointment"
        title="Let’s plan your visit."
        description="Choose a service, pick a sample time and see what the Lumora appointment experience feels like."
      />
      <section
        className="interior-shell interior-section editorial-form-layout"
        aria-label="Appointment demo"
      >
        <Suspense
          fallback={
            <div className="form-panel" role="status">
              Preparing the appointment demo…
            </div>
          }
        >
          <BookingWizard services={services} />
        </Suspense>
        <aside className="editorial-form-aside">
          <div>
            <h2>What should I choose?</h2>
            <p>
              Explore a specific treatment or select a general consultation to try the flow when
              you’re still deciding.
            </p>
            <TextLink href="/services">Compare dental services</TextLink>
          </div>
        </aside>
      </section>
      <EditorialQuestions
        title="Booking questions"
        questions={[
          [
            'Can I change a sample time?',
            'Yes. Use Back during the form, or Edit details on the review screen, to change your sample service, date or time.',
          ],
          [
            'Do the times reflect clinic availability?',
            'The calendar contains sample times for exploring the demo. Submitting the form does not reserve a time.',
          ],
        ]}
      />
    </div>
  );
}
