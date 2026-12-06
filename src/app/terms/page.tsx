import { PageHeading } from '@/components/ui';
export const metadata = { title: 'Website Terms' };
export default function Terms() {
  return (
    <div className="inner-page container legal">
      <PageHeading eyebrow="Using this website" title="Website terms" />
      <div className="notice">
        Draft terms pending clinic and legal review. This preview is not a live dental practice
        service.
      </div>
      <h2>Appointment requests</h2>
      <p>
        Submitting a request does not confirm an appointment. The clinic must review and confirm a
        time. In demo mode, all requests are for testing and do not arrange real care.
      </p>
      <h2>Information and imagery</h2>
      <p>
        Service descriptions introduce treatment topics. They are not a diagnosis or personalized
        advice. Supplied clinic visuals are concept renderings. No staff credentials, patient
        reviews or clinic location are represented as verified.
      </p>
      <h2>Changes and cancellations</h2>
      <p>
        Use the contact form to ask about an existing request. Actual cancellation, rescheduling,
        payment and attendance policies must be published by the clinic before launch.
      </p>
      <h2>Website use</h2>
      <p>
        Please submit accurate contact details for real requests once enabled, avoid sensitive
        medical information in public forms, and do not misuse the service. Official business
        identity and contact details will be added before live operation.
      </p>
    </div>
  );
}
