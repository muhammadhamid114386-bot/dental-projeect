import { EditorialHero } from '@/components/Interior';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata(
  'Demo Privacy Notice',
  'Read how the Lumora frontend demo handles sample form details and browser activity. No form data is transmitted or stored by the app.',
  '/privacy/',
);
export default function Privacy() {
  return (
    <div className="editorial-page">
      <EditorialHero
        current="Privacy notice"
        description="How the Lumora frontend demo handles browser activity and sample form details."
      />
      <div className="interior-shell interior-section legal-copy">
        <h2>Forms are demonstrations</h2>
        <p>
          The appointment and contact forms display a thank-you message in your browser. Form
          details are not submitted, emailed or stored by this application. They are held only while
          you interact with the page and are reset after the demo or when the page is reloaded.
        </p>
        <h2>No accounts or patient records</h2>
        <p>
          This demo has no database, staff accounts, appointment records, inbox, payment processing
          or email service.
        </p>
        <h2>Welcome animation</h2>
        <p>
          A browser session flag remembers whether the welcome animation has already played. This
          flag contains no form details or personal information. There are no application analytics
          or advertising cookies.
        </p>
        <h2>Website hosting</h2>
        <p>
          The hosting provider may process ordinary request logs to deliver website files. This demo
          notice is not a privacy policy for a real dental practice.
        </p>
      </div>
    </div>
  );
}
