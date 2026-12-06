import { MessageCircle } from 'lucide-react';
import { PageHeading } from '@/components/ui';
import ContactForm from '@/components/ContactForm';
import { getSettings, isDemo } from '@/lib/db';
export const metadata = { title: 'Contact' };
export default function Contact() {
  const s = getSettings();
  return (
    <div className="inner-page container">
      <PageHeading
        eyebrow="We’re here to listen"
        title="Let’s talk about your visit."
        description="Questions about a service or your next step? Leave a message for the team."
      />
      <div className="form-layout">
        <aside className="form-aside">
          <MessageCircle />
          <h2>
            A conversation
            <br />
            starts here.
          </h2>
          {s.phone && (
            <p>
              <strong>Call</strong>
              <br />
              <a href={'tel:' + s.phone.replace(/[^+\d]/g, '')}>{s.phone}</a>
            </p>
          )}
          {s.email && (
            <p>
              <strong>Email</strong>
              <br />
              <a href={'mailto:' + s.email}>{s.email}</a>
            </p>
          )}
          {s.address && (
            <p>
              <strong>Visit</strong>
              <br />
              {s.address}
            </p>
          )}
          {!s.phone && !s.email && !s.address && (
            <p>
              Verified clinic contact details, location and opening hours will be published before
              launch.
            </p>
          )}
          <p>
            This inbox is for general enquiries. Please do not share sensitive medical information.
          </p>
        </aside>
        <ContactForm demo={isDemo()} enabled={s.contactEnabled} />
      </div>
    </div>
  );
}
