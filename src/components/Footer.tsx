import Link from 'next/link';
import { Brand, ButtonLink } from './ui';
import type { Settings } from '@/lib/types';
export function BookingCTA() {
  return (
    <section className="booking-cta container" data-reveal>
      <div>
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
export default function Footer({ settings, demo }: { settings: Settings; demo: boolean }) {
  return (
    <footer className="footer container">
      <div className="footer-top">
        <div>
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
          <Link href="/book">Request an appointment</Link>
          <Link href="/contact">Contact us</Link>
          <Link href="/patient-stories">Patient stories</Link>
        </div>
        <div>
          <h2>Get in touch</h2>
          {settings.phone && (
            <a href={'tel:' + settings.phone.replace(/[^+\d]/g, '')}>{settings.phone}</a>
          )}
          {settings.email && <a href={'mailto:' + settings.email}>{settings.email}</a>}
          {settings.address ? (
            <p>{settings.address}</p>
          ) : (
            <p>
              Clinic contact details
              <br />
              will be shared before launch.
            </p>
          )}
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Lumora Dental Clinic</span>
        <div>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/admin">Staff sign in</Link>
        </div>
      </div>
      <p className="concept-note">
        {demo ? 'Demo website · ' : ''}Supplied clinic images are concept visuals. Services and
        clinic information await verification.
      </p>
    </footer>
  );
}
