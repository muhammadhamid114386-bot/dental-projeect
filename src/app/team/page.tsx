import { UsersRound } from 'lucide-react';
import { PageHeading, ButtonLink } from '@/components/ui';
export const metadata = { title: 'Our Team' };
export default function Team() {
  return (
    <div className="inner-page container">
      <PageHeading eyebrow="The people behind the care" title="Meet the Lumora team." />
      <div className="empty-state">
        <UsersRound />
        <h2>Personal introductions, coming soon.</h2>
        <p>
          Verified team profiles will be added when the clinic shares staff details and approved
          photographs. We look forward to introducing the people who will care for your smile.
        </p>
        <ButtonLink href="/contact">Get in touch</ButtonLink>
      </div>
    </div>
  );
}
