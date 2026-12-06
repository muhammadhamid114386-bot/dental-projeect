'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Appointment, Audit, Enquiry, Settings, Staff } from '@/lib/types';
import type { Service } from '@/lib/content';
type AdminData = {
  staff: Staff;
  appointments: Appointment[];
  enquiries: Enquiry[];
  audit: Audit[];
  settings: Settings;
  services: Service[];
  demo: boolean;
};
async function post(path: string, body: unknown) {
  const r = await fetch('/api/admin/' + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await r.json();
  if (!r.ok) throw new Error(data.error);
  return data;
}
export function AdminLogin({ configured }: { configured: boolean }) {
  const router = useRouter(),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError('');
    const form = new FormData(e.currentTarget);
    try {
      await post('login', Object.fromEntries(form));
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to sign in.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="inner-page container">
      <div className="page-heading">
        <span className="eyebrow">Lumora staff</span>
        <h1>Welcome back.</h1>
        <p>Sign in to manage appointment requests and clinic details.</p>
      </div>
      <form className="form-panel login-panel" onSubmit={submit}>
        <h2>Staff sign in</h2>
        {!configured && (
          <div className="notice">
            Staff access is not configured yet. The site owner must create an authorized account
            using the setup instructions.
          </div>
        )}
        {error && (
          <p role="alert" className="error-message">
            {error}
          </p>
        )}
        <div className="field">
          <label htmlFor="staff-email">Email address</label>
          <input id="staff-email" name="email" type="email" autoComplete="username" required />
        </div>
        <div className="field">
          <label htmlFor="staff-password">Password</label>
          <input
            id="staff-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            maxLength={200}
          />
        </div>
        <button className="button" disabled={busy || !configured}>
          {busy ? 'Signing in…' : 'Sign in securely'}
        </button>
      </form>
    </div>
  );
}
export default function AdminDashboard({ initial }: { initial: AdminData }) {
  const router = useRouter(),
    [data, setData] = useState(initial),
    [tab, setTab] = useState('Appointments'),
    [search, setSearch] = useState(''),
    [status, setStatus] = useState(''),
    [date, setDate] = useState(''),
    [serviceFilter, setServiceFilter] = useState(''),
    [edit, setEdit] = useState<Appointment | null>(null),
    [message, setMessage] = useState(''),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false);
  async function mutate(path: string, body: unknown) {
    setBusy(true);
    setError('');
    setMessage('');
    try {
      await post(path, body);
      const r = await fetch('/api/admin/data');
      const fresh = await r.json();
      if (!r.ok) throw new Error(fresh.error);
      setData(fresh);
      setMessage('Changes saved.');
      setEdit(null);
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save.');
      return false;
    } finally {
      setBusy(false);
    }
  }
  const filtered = data.appointments.filter(
    (a) =>
      (!status || a.status === status) &&
      (!date || a.date === date) &&
      (!serviceFilter || a.service === serviceFilter) &&
      `${a.name} ${a.email} ${a.phone} ${a.id}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="admin-shell container">
      <div className="admin-top">
        <div>
          <h1>Clinic dashboard</h1>
          <p>
            {data.staff.email} · {data.staff.role} · {data.settings.timezone}
          </p>
        </div>
        <button
          className="secondary-button"
          onClick={async () => {
            try {
              await post('logout', {});
              router.refresh();
            } catch {
              setError('Unable to sign out. Try again.');
            }
          }}
        >
          Sign out
        </button>
      </div>
      {data.demo && (
        <div className="notice">
          <strong>Demo workspace.</strong> All requests are test records. Changing a demo status
          does not book real care. No email notifications are sent.
        </div>
      )}
      <div className="metrics">
        {['requested', 'confirmed', 'completed', 'cancelled'].map((s) => (
          <div key={s}>
            <strong>{data.appointments.filter((a) => a.status === s).length}</strong>
            <span>{s.charAt(0).toUpperCase() + s.slice(1)}</span>
          </div>
        ))}
      </div>
      <div className="admin-tabs" role="tablist" aria-label="Dashboard sections">
        {[
          'Appointments',
          'Inbox',
          ...(data.staff.role === 'admin' ? ['Availability & contact', 'Services'] : []),
          'Audit trail',
        ].map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => {
              setTab(t);
              setError('');
              setMessage('');
            }}
          >
            {t}
          </button>
        ))}
      </div>
      {error && (
        <div role="alert" className="error-message">
          {error}
        </div>
      )}
      {message && (
        <div role="status" className="notice">
          {message}
        </div>
      )}
      {tab === 'Appointments' && (
        <>
          <div className="filters">
            <input
              aria-label="Search requests"
              placeholder="Search name, email or reference"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              aria-label="Filter status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">All statuses</option>
              {['requested', 'confirmed', 'cancelled', 'completed'].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <select
              aria-label="Filter service"
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
            >
              <option value="">All services</option>
              <option value="consultation">General consultation</option>
              {data.services.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
            </select>
            <input
              type="date"
              aria-label="Filter appointment date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          {edit && (
            <form
              className="admin-editor"
              onSubmit={(e) => {
                e.preventDefault();
                void mutate('appointment', {
                  id: edit.id,
                  status: edit.status,
                  date: edit.date,
                  time: edit.time,
                });
              }}
            >
              <h2>Manage {edit.name}&apos;s request</h2>
              <p className="status-text">
                {edit.email} · {edit.phone}
              </p>
              {edit.note && <p className="notice">{edit.note}</p>}
              <div className="field-row">
                <div className="field">
                  <label htmlFor="edit-date">Date</label>
                  <input
                    id="edit-date"
                    type="date"
                    required
                    value={edit.date}
                    onChange={(e) => setEdit({ ...edit, date: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label htmlFor="edit-time">Time ({data.settings.timezone})</label>
                  <input
                    id="edit-time"
                    type="time"
                    required
                    value={edit.time}
                    onChange={(e) => setEdit({ ...edit, time: e.target.value })}
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="edit-status">Status</label>
                <select
                  id="edit-status"
                  value={edit.status}
                  onChange={(e) =>
                    setEdit({ ...edit, status: e.target.value as Appointment['status'] })
                  }
                >
                  {['requested', 'confirmed', 'cancelled', 'completed'].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <small>
                  Availability is validated when saving. Closing a request releases its slot. Closed
                  records cannot be reopened.
                </small>
              </div>
              <div className="form-actions">
                <button type="button" className="secondary-button" onClick={() => setEdit(null)}>
                  Close
                </button>
                <button disabled={busy} className="button">
                  {busy ? 'Saving…' : 'Save request'}
                </button>
              </div>
            </form>
          )}
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Patient / reference</th>
                  <th>Service</th>
                  <th>Requested time</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((a) => (
                  <tr key={a.id}>
                    <td>
                      {a.name}
                      <small>{a.email}</small>
                      <small>
                        {a.id.slice(0, 8).toUpperCase()}
                        {a.demo ? ' · Demo' : ''}
                      </small>
                    </td>
                    <td>
                      {data.services.find((s) => s.slug === a.service)?.title ||
                        'General consultation'}
                    </td>
                    <td>
                      {a.date}
                      <small>{a.time}</small>
                    </td>
                    <td>
                      <span className="status-pill">{a.status}</span>
                    </td>
                    <td>
                      <button onClick={() => setEdit({ ...a })}>View / manage</button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={5}>No matching appointment requests.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="status-text" style={{ marginTop: 14 }}>
            Showing up to the 1,000 most recent requests. Metrics describe these records.
          </p>
        </>
      )}
      {tab === 'Inbox' && (
        <>
          {data.enquiries.length === 0 && <p>No enquiries yet.</p>}
          {data.enquiries.map((e) => (
            <article className="inbox-item" key={e.id}>
              <h2>{e.subject}</h2>
              <small>
                {e.name} · {e.email} · {e.created_at.slice(0, 10)}
                {e.demo ? ' · Demo' : ''}
              </small>
              <p>{e.message}</p>
              <label>
                Status{' '}
                <select
                  aria-label={'Enquiry status for ' + e.subject}
                  disabled={busy}
                  value={e.status}
                  onChange={(v) => void mutate('enquiry', { id: e.id, status: v.target.value })}
                >
                  {['new', 'read', 'resolved'].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
            </article>
          ))}
        </>
      )}
      {tab === 'Availability & contact' && (
        <SettingsForm
          key={JSON.stringify(data.settings)}
          settings={data.settings}
          busy={busy}
          save={(s) => mutate('settings', s)}
        />
      )}
      {tab === 'Services' && (
        <div className="settings-form">
          {data.services.map((s) => (
            <ServiceForm
              key={s.slug + JSON.stringify(s)}
              service={s}
              busy={busy}
              save={(value) => mutate('service', value)}
            />
          ))}
        </div>
      )}
      {tab === 'Audit trail' && (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Time (UTC)</th>
                <th>Actor</th>
                <th>Action</th>
                <th>Record</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {data.audit.map((a) => (
                <tr key={a.id}>
                  <td>{a.created_at}</td>
                  <td>{a.actor === 'public' ? 'Public form' : a.actor.slice(0, 8)}</td>
                  <td>{a.action}</td>
                  <td>{a.record_id.slice(0, 8)}</td>
                  <td>
                    <details>
                      <summary>View details</summary>
                      <pre style={{ whiteSpace: 'pre-wrap', maxWidth: 350 }}>
                        {JSON.stringify(JSON.parse(a.details), null, 2)}
                      </pre>
                    </details>
                  </td>
                </tr>
              ))}
              {data.audit.length === 0 && (
                <tr>
                  <td colSpan={5}>No recorded actions yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
function SettingsForm({
  settings,
  busy,
  save,
}: {
  settings: Settings;
  busy: boolean;
  save: (s: Settings) => Promise<boolean>;
}) {
  const [s, setS] = useState(settings),
    [blocked, setBlocked] = useState(s.blockedDates.join('\n'));
  return (
    <form
      className="settings-form"
      onSubmit={(e) => {
        e.preventDefault();
        void save({ ...s, blockedDates: blocked.split(/\s+/).filter(Boolean) });
      }}
    >
      <div className="notice">
        Publish only verified clinic details. Schedule changes do not move existing reservations.
        Review affected requests in Appointments. Blocking a date stops new requests for that entire
        date.
      </div>
      <div className="field-row">
        {(['phone', 'email'] as const).map((key) => (
          <div className="field" key={key}>
            <label htmlFor={key}>{key === 'phone' ? 'Official phone' : 'Official email'}</label>
            <input
              id={key}
              type={key === 'email' ? 'email' : 'tel'}
              value={s[key]}
              onChange={(e) => setS({ ...s, [key]: e.target.value })}
            />
          </div>
        ))}
      </div>
      <div className="field">
        <label htmlFor="address">Verified clinic address</label>
        <textarea
          id="address"
          maxLength={300}
          value={s.address}
          onChange={(e) => setS({ ...s, address: e.target.value })}
        />
      </div>
      <div className="field">
        <label htmlFor="timezone">Clinic timezone (IANA)</label>
        <input
          id="timezone"
          required
          value={s.timezone}
          onChange={(e) => setS({ ...s, timezone: e.target.value })}
        />
      </div>
      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={s.bookingEnabled}
          onChange={(e) => setS({ ...s, bookingEnabled: e.target.checked })}
        />
        Accept appointment requests
      </label>
      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={s.contactEnabled}
          onChange={(e) => setS({ ...s, contactEnabled: e.target.checked })}
        />
        Accept contact enquiries
      </label>
      <fieldset>
        <legend>Open days</legend>
        <div className="day-checkboxes">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, i) => (
            <label key={day}>
              <input
                type="checkbox"
                checked={s.days.includes(i)}
                onChange={(e) =>
                  setS({
                    ...s,
                    days: e.target.checked ? [...s.days, i] : s.days.filter((d) => d !== i),
                  })
                }
              />{' '}
              {day}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="field-row">
        <div className="field">
          <label htmlFor="start">Opening time</label>
          <input
            id="start"
            type="time"
            required
            value={s.start}
            onChange={(e) => setS({ ...s, start: e.target.value })}
          />
        </div>
        <div className="field">
          <label htmlFor="end">Closing time</label>
          <input
            id="end"
            type="time"
            required
            value={s.end}
            onChange={(e) => setS({ ...s, end: e.target.value })}
          />
        </div>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="slotMinutes">Slot interval (minutes)</label>
          <input
            id="slotMinutes"
            type="number"
            min={15}
            max={120}
            required
            value={s.slotMinutes}
            onChange={(e) => setS({ ...s, slotMinutes: Number(e.target.value) })}
          />
        </div>
        <div className="field">
          <label htmlFor="capacity">Capacity per slot</label>
          <input
            id="capacity"
            type="number"
            min={1}
            max={10}
            required
            value={s.capacity}
            onChange={(e) => setS({ ...s, capacity: Number(e.target.value) })}
          />
        </div>
      </div>
      <div className="field">
        <label htmlFor="blocked">Blocked dates (one YYYY-MM-DD date per line)</label>
        <textarea id="blocked" value={blocked} onChange={(e) => setBlocked(e.target.value)} />
      </div>
      <button className="button" disabled={busy}>
        {busy ? 'Saving…' : 'Save clinic settings'}
      </button>
    </form>
  );
}
function ServiceForm({
  service,
  busy,
  save,
}: {
  service: Service;
  busy: boolean;
  save: (s: Service) => Promise<boolean>;
}) {
  const [s, setS] = useState(service);
  return (
    <form
      className="service-edit"
      onSubmit={(e) => {
        e.preventDefault();
        void save(s);
      }}
    >
      <h2>{service.title}</h2>
      {(['title', 'summary', 'description'] as const).map((key) => (
        <div className="field" key={key}>
          <label htmlFor={service.slug + key}>{key.charAt(0).toUpperCase() + key.slice(1)}</label>
          {key === 'description' ? (
            <textarea
              id={service.slug + key}
              required
              minLength={20}
              maxLength={1200}
              value={s[key]}
              onChange={(e) => setS({ ...s, [key]: e.target.value })}
            />
          ) : (
            <input
              id={service.slug + key}
              required
              minLength={key === 'summary' ? 5 : 2}
              maxLength={key === 'summary' ? 180 : 80}
              value={s[key]}
              onChange={(e) => setS({ ...s, [key]: e.target.value })}
            />
          )}
        </div>
      ))}
      <div className="field">
        <label htmlFor={s.slug + 'order'}>Display order</label>
        <input
          id={s.slug + 'order'}
          type="number"
          min={0}
          max={100}
          value={s.position}
          onChange={(e) => setS({ ...s, position: Number(e.target.value) })}
        />
      </div>
      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={s.enabled}
          onChange={(e) => setS({ ...s, enabled: e.target.checked })}
        />
        Enabled on the website
      </label>
      <button className="button" disabled={busy}>
        Save service
      </button>
    </form>
  );
}
