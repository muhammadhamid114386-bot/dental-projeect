import { randomBytes, scryptSync, timingSafeEqual, createHash } from 'node:crypto';
import { cookies } from 'next/headers.js';
import { AppError, db } from './db';
import type { Staff } from './types';
import { hasPersistentStorage } from './storage';
export const SESSION_COOKIE = 'lumora_staff';
export const hashToken = (value: string) => createHash('sha256').update(value).digest('hex');
export function hashPassword(password: string) {
  const salt = randomBytes(16).toString('hex');
  return `${salt}:${scryptSync(password, salt, 64).toString('hex')}`;
}
export function verifyPassword(password: string, stored: string) {
  const [salt, key] = stored.split(':');
  const actual = scryptSync(password, salt, 64);
  const expected = Buffer.from(key, 'hex');
  return expected.length === actual.length && timingSafeEqual(actual, expected);
}
export function login(email: string, password: string) {
  const row = db().prepare('SELECT * FROM staff WHERE email=?').get(email.toLowerCase()) as
    (Staff & { password: string }) | undefined;
  const fallback = '00000000000000000000000000000000:' + '00'.repeat(64);
  const valid = verifyPassword(password, row?.password || fallback);
  if (!row || !valid) throw new AppError('Email or password is incorrect.', 401);
  const token = randomBytes(32).toString('hex');
  db().prepare('DELETE FROM sessions WHERE expires<?').run(Date.now());
  db()
    .prepare('INSERT INTO sessions VALUES(?,?,?)')
    .run(hashToken(token), row.id, Date.now() + 8 * 3600000);
  return token;
}
export function sessionFromToken(token: string): Staff | null {
  if (!token || !hasPersistentStorage()) return null;
  const row = db()
    .prepare(
      'SELECT s.id,s.email,s.role FROM staff s JOIN sessions t ON t.staff_id=s.id WHERE t.token=? AND t.expires>?',
    )
    .get(hashToken(token), Date.now()) as Staff | undefined;
  return row ? { ...row } : null;
}
export async function currentStaff() {
  return sessionFromToken((await cookies()).get(SESSION_COOKIE)?.value || '');
}
export async function requireStaff(adminOnly = false) {
  const staff = await currentStaff();
  if (!staff) throw new AppError('Please sign in.', 401);
  if (adminOnly && staff.role !== 'admin')
    throw new AppError('Administrator access required.', 403);
  return staff;
}
export function rateLimit(key: string, limit = 8, windowMs = 900000) {
  const digest = hashToken(key),
    now = Date.now();
  db().prepare('DELETE FROM rate_limits WHERE expires<?').run(now);
  db()
    .prepare('INSERT INTO rate_limits VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET count=count+1')
    .run(digest, now + windowMs);
  const row = db().prepare('SELECT count FROM rate_limits WHERE key=?').get(digest) as {
    count: number;
  };
  if (row.count > limit) throw new AppError('Too many attempts. Please try again later.', 429);
}
