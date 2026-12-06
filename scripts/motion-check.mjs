import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';
const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
});
const reports = [];
for (const reduced of [false, true]) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: reduced ? 'reduce' : 'no-preference',
  });
  await context.addInitScript(() => {
    sessionStorage.setItem('lumora-intro', 'seen');
    window.motionTargets = [];
    const original = Element.prototype.animate;
    Element.prototype.animate = function (...args) {
      window.motionTargets.push(this.className || this.tagName);
      return original.apply(this, args);
    };
  });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('http://127.0.0.1:3000', { waitUntil: 'networkidle' });
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 250) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 120));
    }
  });
  reports.push({
    reducedMotion: reduced,
    animationTargets: await page.evaluate(() => window.motionTargets),
    errors,
  });
  await context.close();
}
await browser.close();
await fs.writeFile('artifacts/motion-report.json', JSON.stringify(reports, null, 2));
console.log(reports);
