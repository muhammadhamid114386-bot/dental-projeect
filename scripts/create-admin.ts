import { createInterface } from 'node:readline/promises';
import { Writable } from 'node:stream';
import { randomUUID } from 'node:crypto';
import { db } from '../src/lib/db';
import { hashPassword } from '../src/lib/auth';
let hidden = false;
const output = new Writable({
  write(chunk, encoding, callback) {
    if (!hidden) process.stdout.write(chunk, encoding);
    callback();
  },
});
const rl = createInterface({ input: process.stdin, output, terminal: !!process.stdin.isTTY });
rl.on('SIGINT', () => {
  rl.close();
  process.exit(130);
});
try {
  const email = (await rl.question('Staff email: ')).trim().toLowerCase();
  const role = (await rl.question('Role (admin/receptionist): ')).trim();
  // Read from the terminal, never a command argument or committed environment file.
  process.stdout.write('Password (hidden; at least 14 characters): ');
  hidden = true;
  const password = await rl.question('');
  hidden = false;
  process.stdout.write('\n');
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !['admin', 'receptionist'].includes(role) ||
    password.length < 14
  )
    throw new Error('Valid email, role and a password of at least 14 characters are required.');
  db()
    .prepare('INSERT INTO staff(id,email,password,role) VALUES(?,?,?,?)')
    .run(randomUUID(), email, hashPassword(password), role);
  console.log('Staff account created. Sign in at /admin.');
} finally {
  rl.close();
}
