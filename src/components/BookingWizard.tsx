'use client';
import { useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { Service } from '@/lib/content';

const sampleTimes = ['09:00', '10:00', '11:30', '14:00', '15:30', '17:00'];
const sampleDetails = {
  name: 'Demo Visitor',
  phone: '0300 0000000',
  email: 'demo@example.com',
  note: '',
};

export default function BookingWizard({ services }: { services: Service[] }) {
  const params = useSearchParams();
  const selected = params.get('service');
  const [step, setStep] = useState(0);
  const [service, setService] = useState(
    services.some((s) => s.slug === selected) ? selected! : 'consultation',
  );
  const [date, setDate] = useState('');
  const [time, setTime] = useState('09:00');
  const [details, setDetails] = useState({ ...sampleDetails });
  const [done, setDone] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const serviceTitle = services.find((s) => s.slug === service)?.title || 'General consultation';

  function go(next: number) {
    setStep(next);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: 'nearest' });
    });
  }
  function submitDemo() {
    setDetails({ ...sampleDetails });
    setDate('');
    setTime('09:00');
    setDone(true);
  }

  return (
    <div className="form-panel">
      <div className="notice">
        <strong>Appointment demo</strong>
        <br />
        Use sample details. Nothing is sent or saved, and no appointment is booked.
      </div>
      {done ? (
        <div className="success-state" role="status">
          <CheckCircle2 />
          <h2>Thank you!</h2>
          <p>You’ve reached the end of the appointment demo.</p>
          <p>No appointment was booked and no information was sent or saved.</p>
          <div className="form-actions">
            <button
              className="secondary-button"
              onClick={() => {
                setDone(false);
                go(0);
              }}
            >
              Try the demo again
            </button>
            <Link className="button" href="/">
              Back to Lumora
            </Link>
          </div>
        </div>
      ) : (
        <>
          <ol className="form-progress" aria-label="Booking progress">
            {['Service', 'Time', 'Details', 'Review'].map((label, i) => (
              <li
                key={label}
                className={i <= step ? 'active' : ''}
                aria-current={step === i ? 'step' : undefined}
              >
                {i + 1}. {label}
              </li>
            ))}
          </ol>
          <h2 ref={heading} tabIndex={-1}>
            {
              [
                'What brings you in?',
                'Pick a sample time.',
                'Try the sample details.',
                'Review your demo.',
              ][step]
            }
          </h2>
          {step === 0 && (
            <>
              <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
                <legend className="status-text">Choose a service</legend>
                <div className="choice-grid">
                  {[{ slug: 'consultation', title: 'General consultation' }, ...services].map(
                    (s) => (
                      <label className="choice" key={s.slug}>
                        <input
                          type="radio"
                          name="service"
                          value={s.slug}
                          checked={service === s.slug}
                          onChange={() => setService(s.slug)}
                        />
                        {s.title}
                      </label>
                    ),
                  )}
                </div>
              </fieldset>
              <div className="form-actions form-actions-next">
                <button className="button" onClick={() => go(1)}>
                  Choose a time <ArrowRight size={18} />
                </button>
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <div className="field">
                <label htmlFor="date">Sample date</label>
                <input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
                <small>
                  These are illustrative times for the demo, not live clinic availability.
                </small>
              </div>
              <div className="slot-grid">
                {sampleTimes.map((slot) => (
                  <button key={slot} aria-pressed={time === slot} onClick={() => setTime(slot)}>
                    {slot}
                  </button>
                ))}
              </div>
              <div className="form-actions">
                <button className="secondary-button" onClick={() => go(0)}>
                  Back
                </button>
                <button className="button" disabled={!date} onClick={() => go(2)}>
                  Your details <ArrowRight size={18} />
                </button>
              </div>
            </>
          )}
          {step === 2 && (
            <form
              autoComplete="off"
              onSubmit={(e) => {
                e.preventDefault();
                go(3);
              }}
            >
              <div className="field">
                <label htmlFor="name">Full name</label>
                <input
                  id="name"
                  required
                  minLength={2}
                  maxLength={100}
                  value={details.name}
                  onChange={(e) => setDetails({ ...details, name: e.target.value })}
                />
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="phone">Phone number</label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    pattern="\+?[0-9 ()\-]{7,24}"
                    value={details.phone}
                    onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label htmlFor="email">Email address</label>
                  <input
                    id="email"
                    type="email"
                    required
                    maxLength={200}
                    value={details.email}
                    onChange={(e) => setDetails({ ...details, email: e.target.value })}
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="note">
                  Anything else? <small>Optional · Use dummy text only.</small>
                </label>
                <textarea
                  id="note"
                  maxLength={400}
                  value={details.note}
                  onChange={(e) => setDetails({ ...details, note: e.target.value })}
                />
              </div>
              <div className="form-actions">
                <button type="button" className="secondary-button" onClick={() => go(1)}>
                  Back
                </button>
                <button className="button" type="submit">
                  Review demo <ArrowRight size={18} />
                </button>
              </div>
            </form>
          )}
          {step === 3 && (
            <>
              <dl className="review-list">
                {[
                  ['Service', serviceTitle],
                  ['Sample date', date],
                  ['Sample time', time],
                  ['Name', details.name],
                  ['Phone', details.phone],
                  ['Email', details.email],
                  ...(details.note ? [['Note', details.note]] : []),
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="status-text">
                Click submit to see the demo thank-you message. Nothing will be sent or saved.
              </p>
              <div className="form-actions">
                <button className="secondary-button" onClick={() => go(2)}>
                  Edit details
                </button>
                <button className="button" onClick={submitDemo}>
                  Submit demo
                </button>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
