import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
export function ToothLogo({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 52" fill="none" aria-hidden="true">
      <path
        d="M24 10C16 2 5 4 6 17c0 7 5 10 6 17 1 5 1 12 5 12 4 0 3-15 7-15s3 15 7 15c4 0 4-7 5-12 1-7 6-10 6-17C43 4 32 2 24 10Z"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path d="M16 8c5 4 10 6 15 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Lumora Dental Clinic home">
      <ToothLogo />
      <span>
        <strong>Lumora</strong> <span>Dental Clinic</span>
      </span>
    </Link>
  );
}
export function ButtonLink({
  href,
  children,
  variant = '',
  arrow = true,
  className = '',
}: {
  href: string;
  children: React.ReactNode;
  variant?: string;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link href={href} className={`button ${variant} ${className}`}>
      {children}
      {arrow && <ArrowRight size={19} />}
    </Link>
  );
}
export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="page-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
  );
}
