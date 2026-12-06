import { PageHeading } from '@/components/ui';
export const metadata = { title: 'Demo Privacy Notice' };
export default function Privacy() {
  return (
    <div className="inner-page container legal">
      <PageHeading eyebrow="About this demo" title="Privacy notice" />
      <div className="notice">
        Lumora is a frontend design reference, not an operating dental clinic website. Please use
        dummy details when trying its forms.
      </div>
      <h2>Forms are demonstrations</h2>
      <p>
        The appointment and contact forms display a thank-you message in your browser. Form details
        are not submitted, emailed or stored by this application. They are held only while you
        interact with the page and are reset after the demo or when the page is reloaded.
      </p>
      <h2>No accounts or patient records</h2>
      <p>
        This demo has no database, staff accounts, appointment records, inbox, payment processing or
        email service.
      </p>
      <h2>Welcome animation</h2>
      <p>
        A browser session flag remembers whether the welcome animation has already played. This flag
        contains no form details or personal information. There are no application analytics or
        advertising cookies.
      </p>
      <h2>Website hosting</h2>
      <p>
        The hosting provider may process ordinary request logs to deliver website files. This demo
        notice is not a privacy policy for a real dental practice.
      </p>
    </div>
  );
}
