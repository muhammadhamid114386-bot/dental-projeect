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
const canonicalOrigin = 'https://dental-projeect-itshamid-com.vercel.app';
const titles = new Set();
for (const route of routes) {
  const html = await fs.readFile(path.join('out', route, 'index.html'), 'utf8');
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  const canonical = `${canonicalOrigin}/${route ? `${route}/` : ''}`;
  assert.ok(title && !titles.has(title), `${route || 'homepage'} needs a unique title`);
  assert.ok(description && description.length > 70, `${route || 'homepage'} needs a description`);
  assert.ok(html.includes('<meta name="robots" content="noindex, nofollow"'), `${route || 'homepage'} must remain noindex`);
  assert.ok(html.includes(`<link rel="canonical" href="${canonical}"`), `${route || 'homepage'} canonical`);
  assert.ok(html.includes(`<meta property="og:url" content="${canonical}"`), `${route || 'homepage'} social URL`);
  titles.add(title);
}
const homeHtml = await fs.readFile('out/index.html', 'utf8');
const conceptJson = homeHtml.match(/<script type="application\/ld\+json">(.*?)<\/script>/)?.[1];
assert.ok(conceptJson, 'homepage CreativeWork data');
const concept = JSON.parse(conceptJson);
assert.equal(concept['@type'], 'CreativeWork');
assert.equal(concept.creator.name, 'Muhammad Hamid');
assert.equal(concept.creator.url, 'https://itshamid.com/');
assert.ok(homeHtml.includes('Independent website concept · No real appointments'));
assert.match(homeHtml, /href="https:\/\/itshamid\.com\/" rel="nofollow"/);
const robotsText = await fs.readFile('out/robots.txt', 'utf8');
assert.match(robotsText, /User-Agent: \*\r?\nAllow: \/\s*$/m);
assert.match(robotsText, /User-Agent: OAI-SearchBot\r?\nDisallow: \/\s*$/m);
assert.match(robotsText, /User-Agent: GPTBot\r?\nDisallow: \/\s*$/m);
assert.doesNotMatch(await fs.readFile('out/sitemap.xml', 'utf8'), /<url>/);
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
  'Static export verified: 13 pages, unique metadata/canonicals, accurate concept schema, noindex, no API/admin/database/auth or persistent form storage.',
);
