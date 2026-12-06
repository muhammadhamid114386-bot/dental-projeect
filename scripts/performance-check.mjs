import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';
const browser = await chromium.launch({
  headless: true,
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
});
const reports = [];
for (const width of [390, 1440]) {
  const context = await browser.newContext({
    viewport: { width, height: 900 },
    reducedMotion: 'reduce',
  });
  await context.addInitScript(() => {
    window.lumoraMetrics = { lcp: null, cls: 0, events: [], shifts: [] };
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) window.lumoraMetrics.lcp = entry.startTime;
    }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries())
        if (!entry.hadRecentInput) {
          window.lumoraMetrics.cls += entry.value;
          window.lumoraMetrics.shifts.push({
            value: entry.value,
            sources: entry.sources.map((s) => ({
              node: s.node?.className,
              previous: s.previousRect.toJSON(),
              current: s.currentRect.toJSON(),
            })),
          });
        }
    }).observe({ type: 'layout-shift', buffered: true });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries())
        if (entry.interactionId) window.lumoraMetrics.events.push(entry.duration);
    }).observe({ type: 'event', buffered: true, durationThreshold: 16 });
  });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:3000', { waitUntil: 'networkidle' });
  await page.bringToFront();
  await page
    .waitForFunction(() => window.lumoraMetrics.lcp !== null, null, { timeout: 5000 })
    .catch(() => {});
  await page.waitForTimeout(1200);
  await page.getByRole('button', { name: width < 768 ? 'Open menu' : 'Search website' }).click();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(200);
  reports.push({
    width,
    ...(await page.evaluate(() => window.lumoraMetrics)),
    context:
      'Local production, no network/CPU throttling, reduced motion; synthetic sample, not field INP.',
  });
  await context.close();
}
await browser.close();
await fs.writeFile('artifacts/performance-report.json', JSON.stringify(reports, null, 2));
console.log(reports);
