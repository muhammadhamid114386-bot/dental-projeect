import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';
import sharp from 'sharp';
const browser = await chromium.launch({
  headless: true,
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
});
await fs.mkdir('artifacts/screenshots', { recursive: true });
const reports = [];
for (const width of [320, 375, 390, 430, 768, 1024, 1122, 1280, 1440, 1920]) {
  const context = await browser.newContext({
    viewport: { width, height: 900 },
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('http://127.0.0.1:3000', { waitUntil: 'networkidle' });
  await page.evaluate(async () => {
    const images = [...document.querySelectorAll('main img')];
    for (const img of images) {
      img.loading = 'eager';
      await img.decode().catch(() => {});
    }
    await document.fonts.ready;
  });
  await page.screenshot({ path: `artifacts/screenshots/home-${width}.png`, fullPage: true });
  await page.screenshot({ path: `artifacts/screenshots/fold-${width}.png` });
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth,
    images: [...document.querySelectorAll('main img')]
      .filter((i) => !i.complete || i.naturalWidth === 0)
      .map((i) => i.src),
    h1: document.querySelectorAll('h1').length,
    hero: document.querySelector('.hero')?.getBoundingClientRect().height,
  }));
  reports.push({ width, ...metrics, errors });
  await context.close();
}
await browser.close();
await fs.writeFile('artifacts/visual-report.json', JSON.stringify(reports, null, 2));
await sharp('artifacts/screenshots/home-1122.png')
  .extract({ left: 0, top: 0, width: 1122, height: 1402 })
  .toFile('artifacts/screenshots/reference-comparison-site.png');
await sharp({ create: { width: 2244, height: 1402, channels: 3, background: '#fff' } })
  .composite([
    { input: 'source-assets/homepage-reference.png', left: 0, top: 0 },
    { input: 'artifacts/screenshots/reference-comparison-site.png', left: 1122, top: 0 },
  ])
  .png()
  .toFile('artifacts/screenshots/side-by-side.png');
console.log(reports);
