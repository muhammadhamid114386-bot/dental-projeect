import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import path from 'node:path';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import { chromium } from '@playwright/test';

await fs.mkdir('artifacts', { recursive: true });
const databaseDirectory = path.resolve('artifacts', 'vercel-must-not-create-' + randomUUID());
const base = 'http://127.0.0.1:3300';
const child = spawn(
  process.execPath,
  ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', '3300'],
  {
    cwd: process.cwd(),
    env: {
      ...process.env,
      VERCEL: '1',
      SITE_URL: base,
      DATABASE_PATH: path.join(databaseDirectory, 'db.sqlite'),
      DEMO_MODE: 'true',
      NEXT_TELEMETRY_DISABLED: '1',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
    windowsHide: true,
  },
);
let log = '';
child.stdout.on('data', (b) => {
  log += b;
});
child.stderr.on('data', (b) => {
  log += b;
});
let browser;
try {
  let ready = false;
  for (let attempt = 0; attempt < 80; attempt++) {
    try {
      if ((await fetch(base + '/api/public')).ok) {
        ready = true;
        break;
      }
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  assert.ok(ready, 'Vercel-mode production server starts without database access');
  const publicData = await (await fetch(base + '/api/public')).json();
  assert.equal(publicData.services.length, 4);
  assert.equal(publicData.settings.bookingEnabled, false);
  assert.equal(publicData.settings.contactEnabled, false);
  const routes = [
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
    '/admin',
    '/privacy',
    '/terms',
  ];
  for (const route of routes) assert.equal((await fetch(base + route)).status, 200, route);
  assert.equal((await fetch(base + '/missing-page')).status, 404);
  const availability = await (await fetch(base + '/api/availability?date=2027-01-05')).json();
  assert.deepEqual(availability.slots, []);
  const admin = await fetch(base + '/api/admin/data', {
    headers: { Cookie: 'lumora_staff=forged' },
  });
  assert.equal(admin.status, 401);
  const session = await (
    await fetch(base + '/api/admin/session', { headers: { Cookie: 'lumora_staff=forged' } })
  ).json();
  assert.equal(session.staff, null);
  for (const endpoint of [
    'book',
    'contact',
    'admin/login',
    'admin/settings',
    'admin/appointment',
  ]) {
    const response = await fetch(base + '/api/' + endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: base },
      body: '{}',
    });
    assert.equal(response.status, 503, endpoint);
    assert.match((await response.json()).error, /not configured/);
    assert.equal(response.headers.get('set-cookie'), null);
  }
  browser = await chromium.launch({
    headless: true,
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  });
  const page = await browser.newPage({
    viewport: { width: 1122, height: 1402 },
    reducedMotion: 'reduce',
  });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(base, { waitUntil: 'networkidle' });
  assert.match(await page.locator('h1').innerText(), /Advanced\s+Dental Care/);
  await page.screenshot({ path: 'artifacts/vercel-homepage.png' });
  await page.goto(base + '/book', { waitUntil: 'networkidle' });
  assert.equal(await page.getByRole('button', { name: 'Choose a time' }).isDisabled(), true);
  await page.goto(base + '/contact', { waitUntil: 'networkidle' });
  assert.equal(await page.getByRole('button', { name: 'Save demo message' }).isDisabled(), true);
  await page.goto(base + '/admin', { waitUntil: 'networkidle' });
  assert.match(await page.locator('h1').innerText(), /Staff access is not configured/);
  assert.equal(await page.locator('input[type=password]').count(), 0);
  assert.deepEqual(errors, []);
  assert.equal(
    await fs.stat(databaseDirectory).then(
      () => true,
      () => false,
    ),
    false,
    'No SQLite directory is created',
  );
  await fs.writeFile(
    'artifacts/vercel-report.json',
    JSON.stringify(
      {
        passed: true,
        publicRoutes: routes.length,
        databaseDirectoryCreated: false,
        unavailableWritesRejected: true,
        forgedSessionRejected: true,
        disabledFormsVerified: true,
        runtimeErrors: errors,
      },
      null,
      2,
    ),
  );
  console.log(
    'Vercel smoke passed: 14 pages render, SQLite untouched, forms and staff mutations safely disabled.',
  );
} catch (error) {
  console.error(log);
  throw error;
} finally {
  if (browser) await browser.close();
  if (child.exitCode === null) {
    const stopped = once(child, 'exit');
    child.kill();
    await stopped;
  }
}
