import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { initialServices, type Service } from './content';
import type { Settings, Appointment, Staff } from './types';
import { hasPersistentStorage, STORAGE_UNAVAILABLE_MESSAGE } from './storage';
export const isDemo = () => process.env.DEMO_MODE !== 'false';
let connection: DatabaseSync | undefined;
export function db() {
  if (!hasPersistentStorage()) throw new AppError(STORAGE_UNAVAILABLE_MESSAGE, 503);
  if (connection) return connection;
  // The database is runtime state, never a build artifact to trace into a deployment.
  const file = path.resolve(
    /* turbopackIgnore: true */ process.env.DATABASE_PATH || './data/lumora.sqlite',
  );
  fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
  connection = new DatabaseSync(file);
  connection.exec(
    fs.readFileSync(path.join(process.cwd(), 'migrations', '001_initial.sql'), 'utf8'),
  );
  const defaults = defaultSettings();
  connection
    .prepare('INSERT OR IGNORE INTO settings(id,value) VALUES(1,?)')
    .run(JSON.stringify(defaults));
  for (const service of initialServices)
    connection
      .prepare('INSERT OR IGNORE INTO services(slug,value) VALUES(?,?)')
      .run(service.slug, JSON.stringify(service));
  return connection;
}
function defaultSettings(): Settings {
  const enabled = hasPersistentStorage() && isDemo();
  return {
    phone: '',
    email: '',
    address: '',
    timezone: process.env.CLINIC_TIMEZONE || 'Asia/Karachi',
    days: enabled ? [1, 2, 3, 4, 5, 6] : [],
    start: '09:00',
    end: '17:00',
    slotMinutes: 30,
    capacity: 1,
    blockedDates: [],
    bookingEnabled: enabled,
    contactEnabled: enabled,
  };
}
export function getSettings(): Settings {
  if (!hasPersistentStorage()) return defaultSettings();
  return JSON.parse(
    (db().prepare('SELECT value FROM settings WHERE id=1').get() as { value: string }).value,
  );
}
export function getServices(includeDisabled = false): Service[] {
  if (!hasPersistentStorage()) return initialServices.map((service) => ({ ...service }));
  return (db().prepare('SELECT value FROM services').all() as { value: string }[])
    .map((s) => JSON.parse(s.value) as Service)
    .filter((s) => includeDisabled || s.enabled)
    .sort((a, b) => a.position - b.position);
}
export function audit(actor: string, action: string, id: string, details: object = {}) {
  db()
    .prepare('INSERT INTO audit(actor,action,record_id,details,created_at) VALUES(?,?,?,?,?)')
    .run(actor, action, id, JSON.stringify(details), new Date().toISOString());
}
export class AppError extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message);
  }
}
export function inTransaction<T>(fn: () => T): T {
  const store = db();
  store.exec('BEGIN IMMEDIATE');
  try {
    const result = fn();
    store.exec('COMMIT');
    return result;
  } catch (e) {
    store.exec('ROLLBACK');
    throw e;
  }
}
export function clinicNow(settings = getSettings()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: settings.timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const p = (type: string) => parts.find((x) => x.type === type)!.value;
  return { date: `${p('year')}-${p('month')}-${p('day')}`, time: `${p('hour')}:${p('minute')}` };
}
const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
export function slotsForDate(date: string, excludeId?: string) {
  const settings = getSettings(),
    now = clinicNow(settings),
    target = new Date(date + 'T12:00:00Z');
  if (
    !settings.bookingEnabled ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    Number.isNaN(target.getTime()) ||
    target.toISOString().slice(0, 10) !== date ||
    date < now.date ||
    target.getTime() > Date.now() + 90 * 86400000 ||
    !settings.days.includes(target.getUTCDay()) ||
    settings.blockedDates.includes(date)
  )
    return [];
  const reserved = db()
    .prepare(
      "SELECT time,COUNT(*) AS count FROM appointments WHERE date=? AND status IN ('requested','confirmed') AND id!=? GROUP BY time",
    )
    .all(date, excludeId || '') as { time: string; count: number }[];
  const result: string[] = [];
  for (
    let m = minutes(settings.start);
    m + settings.slotMinutes <= minutes(settings.end);
    m += settings.slotMinutes
  ) {
    const t = `${Math.floor(m / 60)
      .toString()
      .padStart(2, '0')}:${(m % 60).toString().padStart(2, '0')}`;
    if (
      (date > now.date || t > now.time) &&
      (reserved.find((r) => r.time === t)?.count || 0) < settings.capacity
    )
      result.push(t);
  }
  return result;
}
function getSeat(date: string, time: string, excludeId = '') {
  const busy = db()
    .prepare(
      "SELECT seat FROM appointments WHERE date=? AND time=? AND id!=? AND status IN ('requested','confirmed')",
    )
    .all(date, time, excludeId) as { seat: number }[];
  for (let seat = 0; seat < getSettings().capacity; seat++)
    if (!busy.some((b) => b.seat === seat)) return seat;
  throw new AppError('That time has just been taken. Please choose another.', 409);
}
export function requestAppointment(input: {
  service: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
  note: string;
}) {
  return inTransaction(() => {
    if (!getSettings().bookingEnabled)
      throw new AppError('Appointment requests are not open yet.', 503);
    if (input.service !== 'consultation' && !getServices().some((s) => s.slug === input.service))
      throw new AppError('Please choose an available service.');
    if (!slotsForDate(input.date).includes(input.time))
      throw new AppError('That time is unavailable. Please choose another.', 409);
    const id = randomUUID(),
      timestamp = new Date().toISOString(),
      seat = getSeat(input.date, input.time);
    db()
      .prepare('INSERT INTO appointments VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)')
      .run(
        id,
        input.service,
        input.date,
        input.time,
        seat,
        input.name,
        input.phone,
        input.email,
        input.note,
        'requested',
        Number(isDemo()),
        timestamp,
        timestamp,
      );
    audit('public', 'appointment.requested', id);
    return { reference: id.slice(0, 8).toUpperCase(), demo: isDemo(), status: 'requested' };
  });
}
export function updateAppointment(
  actor: Staff,
  input: { id: string; status: Appointment['status']; date: string; time: string },
) {
  return inTransaction(() => {
    const old = db().prepare('SELECT * FROM appointments WHERE id=?').get(input.id) as
      Appointment | undefined;
    if (!old) throw new AppError('Request not found.', 404);
    const transitions: Record<string, string[]> = {
      requested: ['requested', 'confirmed', 'cancelled'],
      confirmed: ['confirmed', 'cancelled', 'completed'],
      cancelled: [],
      completed: [],
    };
    if (!transitions[old.status].includes(input.status))
      throw new AppError('This status transition is not allowed.');
    const rescheduled = old.date !== input.date || old.time !== input.time;
    if ((input.status === 'completed' || input.status === 'cancelled') && rescheduled)
      throw new AppError('Keep the original time when closing a request.');
    if (input.status === 'completed') {
      const now = clinicNow();
      if (old.date > now.date || (old.date === now.date && old.time > now.time))
        throw new AppError('A future appointment cannot be completed.');
    }
    let seat = old.seat;
    if (input.status === 'requested' || input.status === 'confirmed') {
      if (!slotsForDate(input.date, input.id).includes(input.time))
        throw new AppError('This time is no longer available.', 409);
      seat = getSeat(input.date, input.time, input.id);
    }
    db()
      .prepare('UPDATE appointments SET date=?,time=?,seat=?,status=?,updated_at=? WHERE id=?')
      .run(input.date, input.time, seat, input.status, new Date().toISOString(), input.id);
    audit(
      actor.id,
      rescheduled ? 'appointment.rescheduled' : `appointment.${input.status}`,
      input.id,
      { from: { date: old.date, time: old.time, status: old.status }, to: input },
    );
  });
}
