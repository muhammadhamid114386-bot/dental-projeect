import { ButtonLink } from '@/components/ui';
export default function NotFound() {
  return (
    <div className="inner-page container">
      <div className="empty-state">
        <span className="eyebrow">Page not found</span>
        <h1>Let’s find your way back.</h1>
        <p>This page may have moved, or the service may not currently be available.</p>
        <ButtonLink href="/">Back to Lumora</ButtonLink>
      </div>
    </div>
  );
}
