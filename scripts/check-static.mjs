import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
const routes = [
  '',
  'about',
  'services',
  'services/teeth-cleaning',
  'services/cavity-treatment',
  'services/dental-implants',
  'services/orthodontics',
  'team',
  'patient-stories',
  'book',
  'contact',
  'privacy',
  'terms',
];
for (const route of routes)
  assert.ok((await fs.stat(path.join('out', route, 'index.html'))).isFile(), route || 'homepage');
for (const removed of [
  'out/api',
  'out/admin',
  'src/app/api/[...path]/route.ts',
  'src/app/admin/page.tsx',
  'src/lib/db.ts',
  'src/lib/auth.ts',
])
  assert.equal(
    await fs.stat(removed).then(
      () => true,
      () => false,
    ),
    false,
    removed + ' must not exist',
  );
async function inspect(directory) {
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) await inspect(file);
    else if (/\.tsx?$/.test(file))
      assert.doesNotMatch(
        await fs.readFile(file, 'utf8'),
        /node:sqlite|next\/headers|fetch\s*\(|XMLHttpRequest|sendBeacon|localStorage|['"]use server['"]/,
        file + ' must remain frontend-only',
      );
  }
}
await inspect('src');
assert.ok((await fs.stat('out/book/__next.book.__PAGE__.txt')).isFile());
assert.doesNotMatch(await fs.readFile('out/index.html', 'utf8'), /\/_next\/image\?/);
console.log(
  'Static export verified: 13 pages, no API/admin/database/auth, no form network or persistent-storage calls.',
);
