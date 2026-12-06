import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { randomUUID } from 'node:crypto';
import { db, getSettings, requestAppointment } from '../../src/lib/db';
import { hashPassword } from '../../src/lib/auth';
import type { Settings } from '../../src/lib/types';
const email = 'qa-' + randomUUID() + '@example.test',
  password = 'QA-' + randomUUID(),
  staffId = randomUUID(),
  receptionId = randomUUID();
const receptionEmail = 'reception-' + randomUUID() + '@example.test';
const today = new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10);
process.env.DATABASE_PATH = process.env.LUMORA_E2E_DB;
let originalSettings: Settings;
test.use({ reducedMotion: 'reduce' });
test.beforeAll(() => {
  originalSettings = getSettings();
  db().prepare('DELETE FROM rate_limits').run();
  db()
    .prepare('UPDATE settings SET value=?')
    .run(
      JSON.stringify({
        ...originalSettings,
        days: [0, 1, 2, 3, 4, 5, 6],
        bookingEnabled: true,
        contactEnabled: true,
      }),
    );
  for (const [id, mail, role] of [
    [staffId, email, 'admin'],
    [receptionId, receptionEmail, 'receptionist'],
  ])
    db().prepare('INSERT INTO staff VALUES(?,?,?,?)').run(id, mail, hashPassword(password), role);
});
test.afterAll(() => {
  db().prepare('DELETE FROM appointments WHERE email=?').run(email);
  db().prepare('DELETE FROM enquiries WHERE email=?').run(email);
  db().prepare('DELETE FROM staff WHERE id IN (?,?)').run(staffId, receptionId);
  db().prepare('UPDATE settings SET value=?').run(JSON.stringify(originalSettings));
});
test('all public routes, service details and 404 render without runtime failures', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  for (const route of [
    '/',
    '/about',
    '/services',
    '/services/teeth-cleaning',
    '/services/cavity-treatment',
    '/services/dental-implants',
    '/services/orthodontics',
    '/team',
    '/patient-stories',
    '/book',
    '/contact',
    '/privacy',
    '/terms',
  ]) {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    const font = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
    expect(font.toLowerCase()).toContain('jakarta');
  }
  const missing = await page.goto('/missing-page');
  expect(missing?.status()).toBe(404);
  expect(errors).toEqual([]);
});
test('desktop service dropdown and search navigate to actual destinations', async ({ page }) => {
  await page.goto('/');
  await page.locator('.service-dropdown summary').click();
  await expect(page.locator('.dropdown-links')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.dropdown-links')).not.toBeVisible();
  await page.getByRole('button', { name: 'Search website' }).click();
  await page.getByLabel('Search services and pages').fill('implant');
  await page.locator('.search-results').getByRole('link', { name: 'Dental Implants' }).click();
  await expect(page).toHaveURL(/services\/dental-implants/);
  await expect(page.getByRole('heading', { name: 'Dental Implants', exact: true })).toBeVisible();
});
test('mobile menu closes with Escape and navigation, and confines keyboard focus', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(page.locator('.mobile-dialog')).toBeVisible();
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => !!document.activeElement?.closest('.mobile-dialog'))).toBe(
      true,
    );
  }
  await page.keyboard.press('Escape');
  await expect(page.locator('.mobile-dialog')).not.toBeVisible();
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.locator('.mobile-dialog').getByRole('link', { name: 'Services', exact: true }).click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(page.locator('.mobile-dialog')).not.toBeVisible();
});
test('booking wizard saves a genuine demo request and reserves its slot', async ({
  page,
  request,
}) => {
  await page.goto('/book?service=teeth-cleaning');
  await page.getByRole('button', { name: 'Choose a time' }).click();
  await page.getByLabel('Preferred date').fill(today);
  await page.getByRole('button', { name: '09:00', exact: true }).click();
  await page.getByRole('button', { name: 'Your details' }).click();
  await page.getByLabel('Full name', { exact: true }).fill('QA Patient');
  await page.getByLabel('Phone number').fill('+12025550123');
  await page.getByLabel('Email address').fill(email);
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Review request' }).click();
  await page.getByRole('button', { name: 'Save demo request' }).click();
  await expect(page.getByRole('heading', { name: 'Demo request saved' })).toBeVisible();
  expect(db().prepare('SELECT status FROM appointments WHERE email=?').get(email)?.status).toBe(
    'requested',
  );
  const conflict = await request.post('/api/book', {
    headers: { Origin: 'http://127.0.0.1:3100' },
    data: {
      service: 'teeth-cleaning',
      date: today,
      time: '09:00',
      name: 'QA Patient',
      email,
      phone: '+12025550123',
      note: '',
      consent: true,
    },
  });
  expect(conflict.status()).toBe(409);
});
test('contact form persists to staff inbox with truthful status', async ({ page }) => {
  await page.goto('/contact');
  await page.getByLabel('Full name', { exact: true }).fill('QA Enquiry');
  await page.getByLabel('Email address').fill(email);
  await page.getByLabel('Your message').fill('This is an automated test enquiry.');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Save demo message' }).click();
  await expect(page.getByRole('heading', { name: 'Demo message saved' })).toBeVisible();
  expect(db().prepare('SELECT name FROM enquiries WHERE email=?').get(email)?.name).toBe(
    'QA Enquiry',
  );
});
test('unauthenticated admin APIs, forged origin, invalid forms and spam are rejected', async ({
  request,
}) => {
  expect((await request.get('/api/admin/data')).status()).toBe(401);
  expect(
    (
      await request.post('/api/admin/settings', {
        headers: { Origin: 'http://127.0.0.1:3100' },
        data: {},
      })
    ).status(),
  ).toBe(401);
  expect(
    (
      await request.post('/api/contact', {
        headers: { Origin: 'https://untrusted.example' },
        data: {},
      })
    ).status(),
  ).toBe(403);
  expect(
    (
      await request.post('/api/book', { headers: { Origin: 'http://127.0.0.1:3100' }, data: {} })
    ).status(),
  ).toBe(400);
  expect(
    (
      await request.post('/api/contact', {
        headers: { Origin: 'http://127.0.0.1:3100' },
        data: {
          name: 'QA',
          email,
          subject: 'Test',
          message: 'A test message',
          consent: true,
          website: 'spam',
        },
      })
    ).status(),
  ).toBe(400);
});
test('staff sign-in, confirmation, audit and logout work; receptionist cannot change settings', async ({
  page,
  request,
}) => {
  db().prepare('DELETE FROM appointments WHERE email=?').run(email);
  requestAppointment({
    service: 'teeth-cleaning',
    date: today,
    time: '11:00',
    name: 'QA Patient',
    email,
    phone: '+12025550123',
    note: '',
  });
  await page.goto('/admin');
  await page.getByLabel('Email address').fill(email);
  await page.getByLabel('Password', { exact: true }).fill(password);
  await page.getByRole('button', { name: 'Sign in securely' }).click();
  await expect(page.getByRole('heading', { name: 'Clinic dashboard' })).toBeVisible();
  await page.getByLabel('Search requests').fill(email);
  await page.getByRole('button', { name: 'View / manage' }).click();
  await page.getByLabel('Status', { exact: true }).selectOption('confirmed');
  await page.getByRole('button', { name: 'Save request', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Changes saved.');
  expect(db().prepare('SELECT status FROM appointments WHERE email=?').get(email)?.status).toBe(
    'confirmed',
  );
  await page.getByRole('tab', { name: 'Audit trail' }).click();
  await expect(
    page.getByRole('cell', { name: 'appointment.confirmed', exact: true }).first(),
  ).toBeVisible();
  const cookie = (await page.context().cookies()).find((c) => c.name === 'lumora_staff');
  expect(cookie?.httpOnly).toBe(true);
  expect(cookie?.sameSite).toBe('Strict');
  await page.getByRole('button', { name: 'Sign out', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Staff sign in', exact: true })).toBeVisible();
  expect((await page.request.get('/api/admin/data')).status()).toBe(401);
  const login = await request.post('/api/admin/login', {
    headers: { Origin: 'http://127.0.0.1:3100' },
    data: { email: receptionEmail, password },
  });
  expect(login.status()).toBe(200);
  const forbidden = await request.post('/api/admin/settings', {
    headers: { Origin: 'http://127.0.0.1:3100' },
    data: originalSettings,
  });
  expect(forbidden.status()).toBe(403);
});
test('WCAG automated checks pass on main routes and forms', async ({ page }) => {
  for (const route of ['/', '/book', '/contact', '/admin']) {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      results.violations,
      JSON.stringify(
        results.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
      ),
    ).toEqual([]);
  }
});
test('admin settings, service visibility and enquiry status persist', async ({ request }) => {
  const headers = { Origin: 'http://127.0.0.1:3100' };
  expect(
    (await request.post('/api/admin/login', { headers, data: { email, password } })).status(),
  ).toBe(200);
  const before = await (await request.get('/api/admin/data')).json();
  const edited = { ...before.settings, blockedDates: [today], address: 'QA test address' };
  expect((await request.post('/api/admin/settings', { headers, data: edited })).status()).toBe(200);
  expect((await (await request.get('/api/availability?date=' + today)).json()).slots).toEqual([]);
  const original = before.services[0];
  expect(
    (
      await request.post('/api/admin/service', { headers, data: { ...original, enabled: false } })
    ).status(),
  ).toBe(200);
  const publicData = await (await request.get('/api/public')).json();
  expect(publicData.services.some((s: { slug: string }) => s.slug === original.slug)).toBe(false);
  const enquiry = before.enquiries.find((e: { email: string }) => e.email === email);
  if (enquiry)
    expect(
      (
        await request.post('/api/admin/enquiry', {
          headers,
          data: { id: enquiry.id, status: 'resolved' },
        })
      ).status(),
    ).toBe(200);
  expect(
    (await request.post('/api/admin/settings', { headers, data: before.settings })).status(),
  ).toBe(200);
  expect((await request.post('/api/admin/service', { headers, data: original })).status()).toBe(
    200,
  );
});
test('first-visit intro can be skipped and is omitted for reduced motion', async ({ browser }) => {
  const context = await browser.newContext({
    reducedMotion: 'no-preference',
    viewport: { width: 1280, height: 900 },
  });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  await page.goto('/');
  await expect(page.getByRole('dialog', { name: 'Welcome to Lumora' })).toBeVisible();
  await page.getByRole('button', { name: 'Skip intro' }).click();
  await expect(page.getByRole('dialog', { name: 'Welcome to Lumora' })).not.toBeVisible();
  await page.reload();
  await expect(page.locator('.intro')).not.toBeVisible();
  expect(errors).toEqual([]);
  await context.close();
});
