import { z } from 'zod';
const clean = (min: number, max: number) => z.string().trim().min(min).max(max);
export const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((v) => {
    const d = new Date(v + 'T12:00:00Z');
    return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
  }, 'Enter a valid date');
export const timeSchema = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);
export const bookingSchema = z.object({
  service: clean(1, 80),
  date: dateSchema,
  time: timeSchema,
  name: clean(2, 100),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d ()-]{7,24}$/, 'Enter a valid phone number'),
  email: z.email().max(200),
  note: z.string().trim().max(400).default(''),
  consent: z.literal(true),
  website: z.string().max(0).default(''),
});
export const contactSchema = z.object({
  name: clean(2, 100),
  email: z.email().max(200),
  subject: clean(2, 100),
  message: clean(10, 1500),
  consent: z.literal(true),
  website: z.string().max(0).default(''),
});
export const settingsSchema = z
  .object({
    phone: z
      .string()
      .max(30)
      .refine((v) => !v || /^\+?[\d ()-]{7,30}$/.test(v)),
    email: z.union([z.literal(''), z.email()]),
    address: z.string().max(300),
    timezone: z.string().refine((v) => {
      try {
        new Intl.DateTimeFormat('en', { timeZone: v });
        return true;
      } catch {
        return false;
      }
    }, 'Invalid timezone'),
    days: z.array(z.number().int().min(0).max(6)).max(7),
    start: timeSchema,
    end: timeSchema,
    slotMinutes: z.number().int().min(15).max(120),
    capacity: z.number().int().min(1).max(10),
    blockedDates: z.array(dateSchema).max(365),
    bookingEnabled: z.boolean(),
    contactEnabled: z.boolean(),
  })
  .refine((v) => v.start < v.end, 'Opening time must precede closing time');
export const serviceSchema = z.object({
  slug: clean(1, 80),
  title: clean(2, 80),
  summary: clean(5, 180),
  description: clean(20, 1200),
  enabled: z.boolean(),
  position: z.number().int().min(0).max(100),
});
export const appointmentUpdateSchema = z.object({
  id: z.uuid(),
  status: z.enum(['requested', 'confirmed', 'cancelled', 'completed']),
  date: dateSchema,
  time: timeSchema,
});
