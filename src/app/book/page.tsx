import { CalendarDays } from 'lucide-react';
import { Suspense } from 'react';
import { PageHeading } from '@/components/ui';
import BookingWizard from '@/components/BookingWizard';
import { services } from '@/lib/content';
export const metadata = { title: 'Book an Appointment' };
export default function Book() {
  return (
    <div className="inner-page container">
      <PageHeading
        eyebrow="A little time for your smile"
        title="Let’s plan your visit."
        description="Explore the appointment experience with sample details. This is a frontend demo for design reference."
      />
      <div className="form-layout">
        <aside className="form-aside">
          <CalendarDays />
          <h2>
            Your next step,
            <br />
            made simple.
          </h2>
          <p>
            Explore a sample service, date and time, then try the form with the dummy details
            provided.
          </p>
          <p>
            <strong>A preview of the experience.</strong>
            <br />
            Submit displays a thank-you message only. No real appointment is arranged.
          </p>
          <p>Please use dummy information. Nothing you enter is sent or saved.</p>
        </aside>
        <Suspense
          fallback={
            <div className="form-panel" role="status">
              Preparing the appointment demo…
            </div>
          }
        >
          <BookingWizard services={services} />
        </Suspense>
      </div>
    </div>
  );
}
