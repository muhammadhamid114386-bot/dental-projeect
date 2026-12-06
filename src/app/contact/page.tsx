import ContactForm from '@/components/ContactForm';
import {
  EditorialHero,
  EditorialImage,
  EditorialQuestions,
  JumpLink,
  TextLink,
} from '@/components/Interior';

export const metadata = { title: 'Contact' };

export default function Contact() {
  return (
    <div className="editorial-page">
      <EditorialHero
        current="Contact"
        title="Let’s talk about your visit."
        description="Have a question about a service or a first visit? Try sending a sample enquiry in the Lumora contact demo."
        media={
          <EditorialImage
            asset="clinic-featured"
            alt="A sunlit treatment room in the Lumora clinic concept"
            priority
          />
        }
      >
        <JumpLink to="message-form">Try the contact form</JumpLink>
      </EditorialHero>
      <section
        id="message-form"
        className="interior-shell interior-section editorial-form-layout"
        aria-label="Contact demo"
      >
        <ContactForm />
        <aside className="editorial-form-aside">
          <div>
            <h2>What can I ask about?</h2>
            <p>
              Use the sample message to explore questions about services, preparing for a visit or
              what the appointment process looks like.
            </p>
            <TextLink href="/services">Browse dental services</TextLink>
          </div>
          <div>
            <h2>Looking for a time?</h2>
            <p>The appointment demo lets you choose a service and a sample date.</p>
            <TextLink href="/book">Open appointment booking</TextLink>
          </div>
          <p className="form-demo-note">
            Use sample details. The form shows a thank-you message in your browser, and your message
            stays on this page.
          </p>
        </aside>
      </section>
      <EditorialQuestions
        title="Contact questions"
        questions={[
          [
            'Where is the clinic located?',
            'The treatment rooms are concept imagery for this design demo. There is no clinic location associated with the preview.',
          ],
          [
            'Will someone reply to my message?',
            'The contact demo shows a thank-you message on screen. It has no inbox or email delivery.',
          ],
          [
            'Can I make an appointment here?',
            'You can try choosing a sample time in the appointment demo. It does not reserve an actual visit.',
          ],
        ]}
      />
    </div>
  );
}
