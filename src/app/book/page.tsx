import { Suspense } from 'react';
import BookingWizard from '@/components/BookingWizard';
import { EditorialHero, EditorialQuestions, TextLink } from '@/components/Interior';
import { services } from '@/lib/content';

export const metadata = { title: 'Book an Appointment' };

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
          <div>
            <h2>What happens when I submit?</h2>
            <p>
              You’ll see a thank-you message. Use the sample information provided, since the demo
              keeps your details in the browser during the interaction.
            </p>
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
