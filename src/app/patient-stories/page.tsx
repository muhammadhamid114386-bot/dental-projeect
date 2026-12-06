import { MessageCircleHeart } from 'lucide-react';
import { PageHeading, ButtonLink } from '@/components/ui';
export const metadata = { title: 'Patient Stories' };
export default function Stories() {
  return (
    <div className="inner-page container">
      <PageHeading eyebrow="Patient stories" title="Real experiences deserve real voices." />
      <div className="empty-state">
        <MessageCircleHeart />
        <h2>A space for your stories.</h2>
        <p>
          There are no published patient stories yet. We will only share genuine experiences with
          the patient’s permission.
        </p>
        <ButtonLink href="/about">Discover our approach</ButtonLink>
      </div>
    </div>
  );
}
