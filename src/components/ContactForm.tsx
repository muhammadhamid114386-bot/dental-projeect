'use client';
import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';

export default function ContactForm() {
  const [done, setDone] = useState(false);
  return (
    <div className="form-panel">
      <div className="notice">
        <strong>Contact form demo</strong>
        <br />
        Use dummy details to try the design. Nothing is sent or saved.
      </div>
      {done ? (
        <div className="success-state" role="status">
          <CheckCircle2 />
          <h2>Thank you!</h2>
          <p>You’ve tried the Lumora contact form demo. No message was sent or saved.</p>
          <div className="form-actions">
            <button className="secondary-button" onClick={() => setDone(false)}>
              Try the demo again
            </button>
            <Link className="button" href="/">
              Back to Lumora
            </Link>
          </div>
        </div>
      ) : (
        <form
          autoComplete="off"
          onSubmit={(e) => {
            e.preventDefault();
            e.currentTarget.reset();
            setDone(true);
          }}
        >
          <h2>How can we help?</h2>
          <div className="field-row">
            <div className="field">
              <label htmlFor="contact-name">Full name</label>
              <input
                id="contact-name"
                required
                minLength={2}
                maxLength={100}
                defaultValue="Demo Visitor"
              />
            </div>
            <div className="field">
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                type="email"
                required
                maxLength={200}
                defaultValue="demo@example.com"
              />
            </div>
          </div>
          <div className="field">
            <label htmlFor="subject">Subject</label>
            <select id="subject" required>
              <option>General enquiry</option>
              <option>Appointment enquiry</option>
              <option>Service information</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="message">Your message</label>
            <textarea
              id="message"
              required
              minLength={10}
              maxLength={1500}
              rows={5}
              defaultValue="I’m exploring the Lumora website demo."
            />
            <small>Please use sample text, not personal or medical information.</small>
          </div>
          <button className="button" type="submit">
            Send message
          </button>
        </form>
      )}
    </div>
  );
}
