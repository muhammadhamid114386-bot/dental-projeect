import Link from 'next/link';
import { Brand, ButtonLink } from './ui';
import { developer } from '@/lib/seo';
export function BookingCTA() {
  return (
    <section className="booking-cta container" data-reveal>
      <div data-reveal-item>
        <span>Let’s take care of your smile</span>
        <h2>Ready when you are.</h2>
        <p>A little time for your smile. A thoughtful next step.</p>
      </div>
      <ButtonLink href="/book" variant="white">
        Book Appointment
      </ButtonLink>
    </section>
  );
}
export default function Footer() {
  return (
    <footer className="footer container">
      <div className="footer-top">
        <div className="footer-brand">
          <Brand />
          <p>
            Thoughtful care.
            <br />A reason to smile.
          </p>
        </div>
        <div>
          <h2>Explore Lumora</h2>
          <Link href="/about">About us</Link>
          <Link href="/services">Our services</Link>
          <Link href="/team">Our team</Link>
        </div>
        <div>
          <h2>Your visit</h2>
          <Link href="/book">Try the appointment demo</Link>
          <Link href="/contact">Contact us</Link>
          <Link href="/patient-stories">Patient stories</Link>
        </div>
        <div className="footer-concept">
          <h2>A vision for better care</h2>
          <p>
            A dental website concept,
            <br />
            created for demonstration.
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Lumora Dental Clinic</span>
        <div>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
      <p className="concept-note">
        Independent website concept by{' '}
        <a href={developer.portfolioUrl} rel="nofollow">
          {developer.name}
        </a>
        . Supplied clinic images are concept visuals. Forms show a thank-you message only; nothing
        is sent or saved. This is not an operating dental clinic.
      </p>
    </footer>
  );
}
