'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { Service } from '@/lib/content';
type Details = {
  name: string;
  phone: string;
  email: string;
  note: string;
  consent: boolean;
  website: string;
};
export default function BookingWizard({
  services,
  demo,
  enabled,
  timezone,
  initialService,
  today,
}: {
  services: Service[];
  demo: boolean;
  enabled: boolean;
  timezone: string;
  initialService: string;
  today: string;
}) {
  const [step, setStep] = useState(0),
    [service, setService] = useState(
      services.some((s) => s.slug === initialService) ? initialService : 'consultation',
    ),
    [date, setDate] = useState(''),
    [time, setTime] = useState(''),
    [slots, setSlots] = useState<string[]>([]),
    [loading, setLoading] = useState(false),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(''),
    [done, setDone] = useState<{ reference: string; demo: boolean } | null>(null),
    [details, setDetails] = useState<Details>({
      name: '',
      phone: '',
      email: '',
      note: '',
      consent: false,
      website: '',
    });
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!date) return;
    const controller = new AbortController();
    fetch('/api/availability?date=' + date, { signal: controller.signal })
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok) throw new Error(data.error);
        setSlots(data.slots);
      })
      .catch((e) => {
        if (e.name !== 'AbortError') setError(e.message || 'Unable to load times.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [date]);
  function go(next: number) {
    setError('');
    setStep(next);
    setTimeout(() => heading.current?.focus(), 0);
  }
  const serviceTitle = services.find((s) => s.slug === service)?.title || 'General consultation';
  async function submit() {
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ service, date, time, ...details }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 409) {
          setTime('');
          setStep(1);
          const response = await fetch('/api/availability?date=' + date);
          if (response.ok) setSlots((await response.json()).slots);
        }
        throw new Error(data.error);
      }
      setDone(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to send your request. Please try again.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="form-panel">
      {demo && enabled && (
        <div className="notice">
          <strong>Demo appointment request</strong>
          <br />
          Use test details only. This saves a demo request and does not book real dental care. Times
          are illustrative, in {timezone}.
        </div>
      )}
      {!enabled && (
        <div className="notice">
          Appointment requests are not open yet. Please check back after the clinic publishes its
          availability.
        </div>
      )}
      {done ? (
        <div className="success-state" role="status">
          <CheckCircle2 />
          <h2>
            {done.demo ? 'Demo request saved' : 'Appointment request received — not yet confirmed.'}
          </h2>
          <p>
            {done.demo
              ? 'Your test request is saved in the demo dashboard. No real appointment has been booked.'
              : 'The clinic will review your request. Please wait for staff confirmation before attending.'}
          </p>
          <p>
            Reference: <strong>{done.reference}</strong>
            <br />
            {serviceTitle} · {date} at {time} ({timezone})
          </p>
          <p>No confirmation email has been sent.</p>
          <Link className="button" href="/">
            Back to Lumora
          </Link>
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
                'Find a time for your smile.',
                'A few details about you.',
                'Review your request.',
              ][step]
            }
          </h2>
          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}
          {step === 0 && (
            <>
              <fieldset disabled={!enabled} style={{ border: 0, padding: 0, margin: 0 }}>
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
              <div className="form-actions">
                <span />
                <button className="button" disabled={!enabled} onClick={() => go(1)}>
                  Choose a time <ArrowRight size={18} />
                </button>
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <div className="field">
                <label htmlFor="date">Preferred date</label>
                <input
                  id="date"
                  type="date"
                  min={today}
                  max={new Date(new Date(today + 'T12:00:00Z').getTime() + 89 * 86400000)
                    .toISOString()
                    .slice(0, 10)}
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setTime('');
                    setSlots([]);
                    setError('');
                    setLoading(true);
                  }}
                />
                <small>Times are shown in {timezone}. Requests need staff confirmation.</small>
              </div>
              <div aria-live="polite">
                {loading ? (
                  <p className="status-text">Checking times…</p>
                ) : date && slots.length === 0 ? (
                  <div className="notice">
                    No times are available on this date. Please choose another day.
                  </div>
                ) : date ? (
                  <>
                    <p className="status-text">Available request times</p>
                    <div className="slot-grid">
                      {slots.map((slot) => (
                        <button
                          key={slot}
                          aria-pressed={time === slot}
                          onClick={() => setTime(slot)}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <p className="status-text">Select a date to see available request times.</p>
                )}
              </div>
              <div className="form-actions">
                <button className="secondary-button" onClick={() => go(0)}>
                  Back
                </button>
                <button className="button" disabled={!time || loading} onClick={() => go(2)}>
                  Your details <ArrowRight size={18} />
                </button>
              </div>
            </>
          )}
          {step === 2 && (
            <form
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
                  autoComplete="name"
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
                    autoComplete="tel"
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
                    autoComplete="email"
                    value={details.email}
                    onChange={(e) => setDetails({ ...details, email: e.target.value })}
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="note">
                  Anything else?{' '}
                  <small>Optional · Please do not include medical or sensitive information.</small>
                </label>
                <textarea
                  id="note"
                  maxLength={400}
                  value={details.note}
                  onChange={(e) => setDetails({ ...details, note: e.target.value })}
                />
              </div>
              <div className="honeypot" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={details.website}
                  onChange={(e) => setDetails({ ...details, website: e.target.value })}
                />
              </div>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  required
                  checked={details.consent}
                  onChange={(e) => setDetails({ ...details, consent: e.target.checked })}
                />
                <span>
                  I agree to be contacted about this request and have read the{' '}
                  <Link href="/privacy" target="_blank">
                    privacy notice
                  </Link>
                  .{' '}
                  {demo
                    ? 'I understand this is a demo.'
                    : 'This is a request, not a confirmed appointment.'}
                </span>
              </label>
              <div className="form-actions">
                <button type="button" className="secondary-button" onClick={() => go(1)}>
                  Back
                </button>
                <button className="button" type="submit">
                  Review request <ArrowRight size={18} />
                </button>
              </div>
            </form>
          )}
          {step === 3 && (
            <>
              <dl className="review-list">
                {[
                  ['Service', serviceTitle],
                  ['Date', date],
                  ['Time', time + ' · ' + timezone],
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
                {demo
                  ? 'This is a demo request. No real appointment or email will be created.'
                  : 'Your request needs staff confirmation. No automatic email is sent.'}
              </p>
              <div className="form-actions">
                <button className="secondary-button" disabled={busy} onClick={() => go(2)}>
                  Edit details
                </button>
                <button className="button" disabled={busy} onClick={submit}>
                  {busy
                    ? 'Sending request…'
                    : demo
                      ? 'Save demo request'
                      : 'Send appointment request'}
                </button>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
