import { EditorialHero } from '@/components/Interior';
export const metadata = { title: 'Demo Website Terms' };
export default function Terms() {
  return (
    <div className="editorial-page">
      <EditorialHero
        current="Website terms"
        description="Lumora is a frontend design demonstration shared as a reference for prospective clients."
      />
      <div className="interior-shell interior-section legal-copy">
        <h2>Illustrative interactions</h2>
        <p>
          Services, sample times and form interactions demonstrate the design. Submitting either
          form shows a thank-you message only. No appointment, enquiry or email is created, and
          nothing entered in the forms is saved.
        </p>
        <h2>Concept imagery and content</h2>
        <p>
          The supplied clinic images are concept renderings. Service text introduces dental topics
          and is not personalized medical advice. Team profiles, patient reviews and clinic contact
          details are not presented as verified business information.
        </p>
        <h2>Trying the forms</h2>
        <p>
          Please use dummy details and avoid personal, payment or medical information. The demo does
          not arrange dental care or provide an urgent-care service.
        </p>
      </div>
    </div>
  );
}
