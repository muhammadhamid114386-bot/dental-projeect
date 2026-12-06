import { PageHeading } from '@/components/ui';
export const metadata = { title: 'Privacy Notice' };
export default function Privacy() {
  return (
    <div className="inner-page container legal">
      <PageHeading eyebrow="Your information" title="Privacy notice" />
      <div className="notice">
        Draft policy for this demonstration. The clinic must review and publish its own privacy
        notice, retention periods and contact information before accepting real patient enquiries.
      </div>
      <h2>What this preview stores</h2>
      <p>
        Appointment requests store the selected service, date, time, name, phone, email, optional
        note and status. Contact enquiries store your name, email, subject and message. Please use
        test details in demo mode and do not submit medical history.
      </p>
      <h2>Why it is stored</h2>
      <p>
        Records support request review, scheduling and enquiry responses. Authorized staff can view
        and manage these records. An audit log records staff actions. No marketing subscription is
        created.
      </p>
      <h2>Sessions and security</h2>
      <p>
        Staff authentication uses a secure session cookie in production. The welcome intro uses
        session storage to avoid repeating. No analytics or advertising cookies are included.
      </p>
      <h2>Retention and your choices</h2>
      <p>
        Before launch, the clinic must define a retention schedule, deletion process and verified
        privacy contact. Demo records should be removed before the service opens to real patients.
        Database backups must follow the same retention and access policy.
      </p>
      <h2>Service providers</h2>
      <p>
        Data is stored on the configured server. Email and SMS integrations are not enabled. Hosting
        provider details and any future processors must be added here before live use.
      </p>
    </div>
  );
}
