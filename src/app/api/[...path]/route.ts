import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import {
  AppError,
  audit,
  db,
  getServices,
  getSettings,
  inTransaction,
  isDemo,
  requestAppointment,
  slotsForDate,
  updateAppointment,
} from '@/lib/db';
import {
  currentStaff,
  hashToken,
  login,
  rateLimit,
  requireStaff,
  SESSION_COOKIE,
} from '@/lib/auth';
import {
  appointmentUpdateSchema,
  bookingSchema,
  contactSchema,
  dateSchema,
  serviceSchema,
  settingsSchema,
} from '@/lib/validation';
import { hasPersistentStorage, STORAGE_UNAVAILABLE_MESSAGE } from '@/lib/storage';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
type Context = { params: Promise<{ path: string[] }> };
function result(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
}
function failure(error: unknown) {
  if (error instanceof z.ZodError)
    return result(
      { error: 'Please check the form fields.', fields: error.flatten().fieldErrors },
      400,
    );
  if (error instanceof AppError) return result({ error: error.message }, error.status);
  console.error('API operation failed', error instanceof Error ? error.message : 'unknown');
  return result({ error: 'Something went wrong. Please try again.' }, 500);
}
export async function GET(req: NextRequest, ctx: Context) {
  try {
    const path = (await ctx.params).path.join('/');
    if (path === 'availability') {
      const date = dateSchema.parse(req.nextUrl.searchParams.get('date'));
      return result({
        slots: slotsForDate(date),
        timezone: getSettings().timezone,
        demo: isDemo(),
      });
    }
    if (path === 'public')
      return result({ services: getServices(), settings: getSettings(), demo: isDemo() });
    if (path === 'admin/session') return result({ staff: await currentStaff() });
    if (path === 'admin/data') {
      const staff = await requireStaff();
      return result({
        staff,
        appointments: db()
          .prepare('SELECT * FROM appointments ORDER BY created_at DESC LIMIT 1000')
          .all(),
        enquiries: db().prepare('SELECT * FROM enquiries ORDER BY created_at DESC LIMIT 500').all(),
        audit: db().prepare('SELECT * FROM audit ORDER BY id DESC LIMIT 200').all(),
        settings: getSettings(),
        services: getServices(true),
        demo: isDemo(),
      });
    }
    return result({ error: 'Not found' }, 404);
  } catch (e) {
    return failure(e);
  }
}
export async function POST(req: NextRequest, ctx: Context) {
  try {
    if (!hasPersistentStorage()) throw new AppError(STORAGE_UNAVAILABLE_MESSAGE, 503);
    const expected = new URL(process.env.SITE_URL || 'http://localhost:3000').origin;
    if (req.headers.get('origin') !== expected)
      throw new AppError('Request origin is not allowed.', 403);
    if (!req.headers.get('content-type')?.startsWith('application/json'))
      throw new AppError('JSON is required.', 415);
    const raw = await req.text();
    if (raw.length > 16000) throw new AppError('Request is too large.', 413);
    let input: unknown;
    try {
      input = JSON.parse(raw);
    } catch {
      throw new AppError('Invalid request.');
    }
    const path = (await ctx.params).path.join('/');
    // Trust forwarded addresses only behind an explicitly configured proxy that overwrites the header.
    const ip =
      process.env.TRUST_PROXY === 'true'
        ? req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'shared'
        : 'shared';
    if (path === 'book') {
      rateLimit('book:' + ip, 12);
      return result(requestAppointment(bookingSchema.parse(input)), 201);
    }
    if (path === 'contact') {
      rateLimit('contact:' + ip, 8);
      if (!getSettings().contactEnabled)
        throw new AppError('Online enquiries are not open yet.', 503);
      const value = contactSchema.parse(input),
        id = randomUUID();
      inTransaction(() => {
        db()
          .prepare(
            'INSERT INTO enquiries(id,name,email,subject,message,demo,created_at) VALUES(?,?,?,?,?,?,?)',
          )
          .run(
            id,
            value.name,
            value.email,
            value.subject,
            value.message,
            Number(isDemo()),
            new Date().toISOString(),
          );
        audit('public', 'enquiry.received', id);
      });
      return result({ demo: isDemo(), received: true }, 201);
    }
    if (path === 'admin/login') {
      const value = z
        .object({ email: z.email().max(200), password: z.string().min(1).max(200) })
        .parse(input);
      rateLimit('login:' + ip, 10);
      rateLimit('account:' + value.email.toLowerCase(), 6);
      const token = login(value.email, value.password);
      (await cookies()).set(SESSION_COOKIE, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        path: '/',
        maxAge: 8 * 3600,
      });
      return result({ ok: true });
    }
    if (path === 'admin/logout') {
      const cookie = await cookies(),
        token = cookie.get(SESSION_COOKIE)?.value;
      if (token) db().prepare('DELETE FROM sessions WHERE token=?').run(hashToken(token));
      cookie.delete(SESSION_COOKIE);
      return result({ ok: true });
    }
    const staff = await requireStaff();
    if (path === 'admin/appointment') {
      updateAppointment(staff, appointmentUpdateSchema.parse(input));
      return result({ ok: true });
    }
    if (path === 'admin/enquiry') {
      const value = z
        .object({ id: z.uuid(), status: z.enum(['new', 'read', 'resolved']) })
        .parse(input);
      inTransaction(() => {
        const r = db()
          .prepare('UPDATE enquiries SET status=? WHERE id=?')
          .run(value.status, value.id);
        if (!r.changes) throw new AppError('Enquiry not found.', 404);
        audit(staff.id, 'enquiry.' + value.status, value.id);
      });
      return result({ ok: true });
    }
    await requireStaff(true);
    if (path === 'admin/settings') {
      const value = settingsSchema.parse(input);
      inTransaction(() => {
        db().prepare('UPDATE settings SET value=? WHERE id=1').run(JSON.stringify(value));
        audit(staff.id, 'settings.updated', '1', value);
      });
      return result({ ok: true });
    }
    if (path === 'admin/service') {
      const value = serviceSchema.parse(input),
        old = getServices(true).find((s) => s.slug === value.slug);
      if (!old) throw new AppError('Service not found.', 404);
      inTransaction(() => {
        db()
          .prepare('UPDATE services SET value=? WHERE slug=?')
          .run(JSON.stringify({ ...old, ...value }), value.slug);
        audit(staff.id, 'service.updated', value.slug);
      });
      return result({ ok: true });
    }
    return result({ error: 'Not found' }, 404);
  } catch (e) {
    return failure(e);
  }
}
