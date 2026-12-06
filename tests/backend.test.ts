import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
process.env.DATABASE_PATH = path.join(
  fs.mkdtempSync(path.join(process.cwd(), 'data-test-')),
  'test.sqlite',
);
process.env.DEMO_MODE = 'true';
const { db, getSettings, requestAppointment, slotsForDate, updateAppointment } =
  await import('../src/lib/db');
const { hashPassword, verifyPassword, login, sessionFromToken, rateLimit } =
  await import('../src/lib/auth');
const { bookingSchema, settingsSchema, dateSchema } = await import('../src/lib/validation');
const admin = { id: randomUUID(), email: 'admin@example.test', role: 'admin' as const };
const settings = {
  ...getSettings(),
  days: [0, 1, 2, 3, 4, 5, 6],
  start: '09:00',
  end: '12:00',
  capacity: 1,
};
db().prepare('UPDATE settings SET value=?').run(JSON.stringify(settings));
const date = new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10);
const request = {
  service: 'teeth-cleaning',
  date,
  time: '09:00',
  name: 'Test Patient',
  phone: '+12025550123',
  email: 'patient@example.test',
  note: '',
};
test('public schema rejects invalid dates, consent, spam, and oversized notes', () => {
  assert.equal(dateSchema.safeParse('2026-02-30').success, false);
  assert.equal(bookingSchema.safeParse({ ...request, consent: false }).success, false);
  assert.equal(
    bookingSchema.safeParse({ ...request, consent: true, website: 'spam' }).success,
    false,
  );
  assert.equal(
    bookingSchema.safeParse({ ...request, consent: true, note: 'x'.repeat(401) }).success,
    false,
  );
  assert.equal(bookingSchema.safeParse({ ...request, consent: true }).success, true);
});
test('booking persists, reserves capacity, rejects conflicts, cancellation releases slot', () => {
  const result = requestAppointment(request);
  assert.equal(result.status, 'requested');
  assert.equal(result.demo, true);
  assert.ok(!slotsForDate(date).includes('09:00'));
  assert.throws(() => requestAppointment(request), /unavailable/);
  const row = db().prepare('SELECT id FROM appointments').get() as { id: string };
  updateAppointment(admin, { id: row.id, status: 'confirmed', date, time: '09:00' });
  assert.equal(
    db().prepare('SELECT status FROM appointments WHERE id=?').get(row.id)?.status,
    'confirmed',
  );
  updateAppointment(admin, { id: row.id, status: 'cancelled', date, time: '09:00' });
  assert.ok(slotsForDate(date).includes('09:00'));
  assert.throws(
    () => updateAppointment(admin, { id: row.id, status: 'confirmed', date, time: '09:00' }),
    /transition/,
  );
});
test('reschedule enforces capacity and atomic rollback', () => {
  requestAppointment({ ...request, time: '09:30' });
  requestAppointment({ ...request, time: '10:00' });
  const row = db().prepare("SELECT id FROM appointments WHERE time='09:30'").get() as {
    id: string;
  };
  assert.throws(
    () => updateAppointment(admin, { id: row.id, status: 'confirmed', date, time: '10:00' }),
    /available/,
  );
  assert.equal(db().prepare('SELECT time FROM appointments WHERE id=?').get(row.id)?.time, '09:30');
  updateAppointment(admin, { id: row.id, status: 'confirmed', date, time: '10:30' });
  assert.ok(slotsForDate(date).includes('09:30'));
  assert.throws(
    () => updateAppointment(admin, { id: row.id, status: 'completed', date, time: '10:30' }),
    /future/,
  );
});
test('past, blocked, closed, and disabled scheduling rejected', () => {
  assert.deepEqual(slotsForDate('2000-01-01'), []);
  assert.deepEqual(slotsForDate('2026-02-30'), []);
  const original = getSettings();
  db()
    .prepare('UPDATE settings SET value=?')
    .run(JSON.stringify({ ...original, blockedDates: [date] }));
  assert.deepEqual(slotsForDate(date), []);
  assert.throws(() => requestAppointment({ ...request, time: '11:00' }), /unavailable/);
  db()
    .prepare('UPDATE settings SET value=?')
    .run(JSON.stringify({ ...original, bookingEnabled: false }));
  assert.throws(() => requestAppointment({ ...request, time: '11:00' }), /not open/);
  db().prepare('UPDATE settings SET value=?').run(JSON.stringify(original));
  assert.equal(
    settingsSchema.safeParse({ ...original, start: '18:00', end: '09:00' }).success,
    false,
  );
});
test('passwords salted, sessions expire, invalid credentials rejected', () => {
  const password = 'test-password-' + randomUUID(),
    hash = hashPassword(password);
  assert.notEqual(hash, hashPassword(password));
  assert.ok(verifyPassword(password, hash));
  assert.ok(!verifyPassword('wrong', hash));
  db().prepare('INSERT INTO staff VALUES(?,?,?,?)').run(admin.id, admin.email, hash, admin.role);
  assert.throws(() => login(admin.email, 'wrong'), /incorrect/);
  const token = login(admin.email, password);
  assert.equal(sessionFromToken(token)?.role, 'admin');
  assert.equal(sessionFromToken('forged'), null);
  db().prepare('UPDATE sessions SET expires=0').run();
  assert.equal(sessionFromToken(token), null);
});
test('rate limits and audit persist in database', () => {
  rateLimit('test-limit', 2);
  rateLimit('test-limit', 2);
  assert.throws(() => rateLimit('test-limit', 2), /Too many/);
  const count = db().prepare('SELECT COUNT(*) AS count FROM audit').get() as { count: number };
  assert.ok(count.count >= 5);
});
test('Vercel serves public defaults without reusing or opening SQLite', () => {
  const previous = process.env.VERCEL;
  const previousDemo = process.env.DEMO_MODE;
  process.env.VERCEL = '1';
  try {
    for (const mode of ['true', 'false']) {
      process.env.DEMO_MODE = mode;
      assert.equal(getSettings().bookingEnabled, false);
      assert.equal(getSettings().contactEnabled, false);
      assert.deepEqual(getSettings().days, []);
      assert.deepEqual(slotsForDate(date), []);
      assert.equal(sessionFromToken('leftover-cookie'), null);
      assert.throws(
        () => db(),
        (error: unknown) => error instanceof Error && 'status' in error && error.status === 503,
      );
      assert.throws(() => requestAppointment(request), /not configured/);
      assert.throws(() => rateLimit('disabled-storage'), /not configured/);
    }
  } finally {
    if (previous === undefined) delete process.env.VERCEL;
    else process.env.VERCEL = previous;
    if (previousDemo === undefined) delete process.env.DEMO_MODE;
    else process.env.DEMO_MODE = previousDemo;
  }
});

test.after(() => {
  db().close();
  fs.rmSync(path.dirname(process.env.DATABASE_PATH!), { recursive: true, force: true });
});
