import { CalendarDays } from 'lucide-react';
import { PageHeading } from '@/components/ui';
import BookingWizard from '@/components/BookingWizard';
import { clinicNow, getServices, getSettings, isDemo } from '@/lib/db';
export const metadata = { title: 'Book an Appointment' };
export default async function Book({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const settings = getSettings();
  return (
    <div className="inner-page container">
      <PageHeading
        eyebrow="A little time for your smile"
        title="Let’s plan your visit."
        description="Choose your care, find a time and tell us how to reach you. We’ll take it one thoughtful step at a time."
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
            A request gives the team a chance to understand what you need and arrange your visit.
          </p>
          <p>
            <strong>Request first. Confirmation next.</strong>
            <br />
            Please wait for staff confirmation before attending.
          </p>
          <p>For your privacy, please keep notes brief and leave out medical information.</p>
        </aside>
        <BookingWizard
          services={getServices()}
          demo={isDemo()}
          enabled={settings.bookingEnabled}
          timezone={settings.timezone}
          initialService={(await searchParams).service || ''}
          today={clinicNow().date}
        />
      </div>
    </div>
  );
}
