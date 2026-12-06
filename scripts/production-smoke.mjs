import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { once } from 'node:events';
import path from 'node:path';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
await fs.mkdir('artifacts', { recursive: true });
const file = path.resolve('artifacts', 'production-' + randomUUID() + '.sqlite');
const child = spawn(
  process.execPath,
  ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', '3200'],
  {
    cwd: process.cwd(),
    env: {
      ...process.env,
      SITE_URL: 'http://127.0.0.1:3200',
      DATABASE_PATH: file,
      DEMO_MODE: 'false',
      NEXT_TELEMETRY_DISABLED: '1',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
    windowsHide: true,
  },
);
let log = '';
child.stdout.on('data', (b) => (log += b));
child.stderr.on('data', (b) => (log += b));
try {
  let ready = false;
  for (let i = 0; i < 80; i++) {
    try {
      if ((await fetch('http://127.0.0.1:3200/api/public')).ok) {
        ready = true;
        break;
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  assert.ok(ready, 'Production server must start');
  const base = 'http://127.0.0.1:3200';
  const publicData = await (await fetch(base + '/api/public')).json();
  assert.equal(publicData.demo, false);
  assert.equal(publicData.settings.bookingEnabled, false);
  assert.equal(publicData.settings.contactEnabled, false);
  assert.deepEqual(publicData.settings.days, []);
  const response = await fetch(base + '/');
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('x-frame-options'), 'DENY');
  assert.ok(response.headers.get('content-security-policy').includes("frame-ancestors 'none'"));
  assert.equal((await fetch(base + '/api/admin/data')).status, 401);
  const store = new DatabaseSync(file);
  const { scryptSync, randomBytes } = await import('node:crypto');
  const password = randomUUID() + randomUUID(),
    salt = randomBytes(16).toString('hex');
  store
    .prepare('INSERT INTO staff VALUES(?,?,?,?)')
    .run(
      randomUUID(),
      'smoke@example.test',
      salt + ':' + scryptSync(password, salt, 64).toString('hex'),
      'admin',
    );
  store.close();
  const login = await fetch(base + '/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: base },
    body: JSON.stringify({ email: 'smoke@example.test', password }),
  });
  assert.equal(login.status, 200);
  const cookie = login.headers.get('set-cookie');
  assert.match(cookie, /HttpOnly/i);
  assert.match(cookie, /Secure/i);
  assert.match(cookie, /SameSite=strict/i);
  const dashboard = await fetch(base + '/api/admin/data', {
    headers: { Cookie: cookie.split(';')[0] },
  });
  assert.equal(dashboard.status, 200);
  assert.equal((await dashboard.json()).staff.role, 'admin');
  await fs.writeFile(
    'artifacts/production-report.json',
    JSON.stringify(
      {
        passed: true,
        freshLiveDatabaseIntakeDisabled: true,
        secureSessionCookie: true,
        unauthenticatedAccessDenied: true,
        securityHeaders: true,
      },
      null,
      2,
    ),
  );
  console.log(
    'Production smoke passed: fresh live mode is closed, staff authentication and secure cookies work, security headers present.',
  );
} catch (error) {
  console.error(log);
  throw error;
} finally {
  child.kill();
  await once(child, 'exit').catch(() => {});
}
