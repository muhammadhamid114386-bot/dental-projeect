'use client';
import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
export default function ContactForm({ demo, enabled }: { demo: boolean; enabled: boolean }) {
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(''),
    [done, setDone] = useState(false);
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setBusy(true);
    setError('');
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...Object.fromEntries(form),
          consent: form.get('consent') === 'on',
        }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setDone(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to send your message.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="form-panel">
      {demo && enabled && (
        <div className="notice">
          <strong>Demo contact form</strong>
          <br />
          Use test details only. Messages are stored in the local demo inbox. No email is sent.
        </div>
      )}
      {!enabled && <div className="notice">Online enquiries are not open yet.</div>}
      {done ? (
        <div className="success-state" role="status">
          <CheckCircle2 />
          <h2>{demo ? 'Demo message saved' : 'Your message has been received.'}</h2>
          <p>
            {demo
              ? 'Your test message is in the demo inbox.'
              : 'The team can now review your message in their inbox.'}{' '}
            No email notification was sent.
          </p>
          <Link className="button" href="/">
            Back to Lumora
          </Link>
        </div>
      ) : (
        <form onSubmit={send}>
          <h2>How can we help?</h2>
          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}
          <fieldset disabled={!enabled || busy} style={{ padding: 0, margin: 0, border: 0 }}>
            <div className="field-row">
              <div className="field">
                <label htmlFor="contact-name">Full name</label>
                <input
                  id="contact-name"
                  name="name"
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                />
              </div>
              <div className="field">
                <label htmlFor="contact-email">Email address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={200}
                  autoComplete="email"
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="subject">Subject</label>
              <select id="subject" name="subject" required>
                <option value="General enquiry">General enquiry</option>
                <option>Appointment request</option>
                <option>Change a request</option>
                <option>Service information</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="message">Your message</label>
              <textarea
                id="message"
                name="message"
                required
                minLength={10}
                maxLength={1500}
                rows={5}
              />
              <small>Please avoid medical details. This form is not for urgent care.</small>
            </div>
            <div className="honeypot" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <label className="checkbox-label">
              <input name="consent" type="checkbox" required />
              <span>
                I agree to be contacted about this enquiry and have read the{' '}
                <Link href="/privacy" target="_blank">
                  privacy notice
                </Link>
                .
              </span>
            </label>
            <button className="button" disabled={busy || !enabled}>
              {busy ? 'Sending…' : demo ? 'Save demo message' : 'Send message'}
            </button>
          </fieldset>
        </form>
      )}
    </div>
  );
}
