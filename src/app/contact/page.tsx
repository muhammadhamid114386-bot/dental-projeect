import { MessageCircle } from 'lucide-react';
import { PageHeading } from '@/components/ui';
import ContactForm from '@/components/ContactForm';
export const metadata = { title: 'Contact' };
export default function Contact() {
  return (
    <div className="inner-page container">
      <PageHeading
        eyebrow="We’re here to listen"
        title="Let’s talk about your visit."
        description="Explore the contact experience in this dental website design demo."
      />
      <div className="form-layout">
        <aside className="form-aside">
          <MessageCircle />
          <h2>
            A conversation
            <br />
            starts here.
          </h2>
          <p>A welcoming space for questions about care, services and your next step.</p>
          <p>
            This is an interactive design reference. Try the form with the sample details provided.
          </p>
          <p>Clicking Send message displays a thank-you message only. Nothing is sent or saved.</p>
        </aside>
        <ContactForm />
      </div>
    </div>
  );
}
