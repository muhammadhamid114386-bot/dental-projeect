import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('all public pages and service details load with the intended font', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  for (const route of [
    '/',
    '/about/',
    '/services/',
    '/services/teeth-cleaning/',
    '/services/cavity-treatment/',
    '/services/dental-implants/',
    '/services/orthodontics/',
    '/team/',
    '/patient-stories/',
    '/book/',
    '/contact/',
    '/privacy/',
    '/terms/',
  ]) {
    expect((await page.goto(route))?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    expect(
      (await page.evaluate(() => getComputedStyle(document.body).fontFamily)).toLowerCase(),
    ).toContain('jakarta');
  }
  expect((await page.goto('/unknown-page/'))?.status()).toBe(404);
  expect(errors).toEqual([]);
});

test('every service guide has distinct content and starts booking with the right service', async ({
  page,
}) => {
  const guides = [
    [
      'teeth-cleaning',
      'Teeth Cleaning',
      'Have your teeth cleaned',
      'Is a cleaning the same as a checkup?',
    ],
    [
      'cavity-treatment',
      'Cavity Treatment',
      'Discuss a restoration',
      'Can a filling match my tooth color?',
    ],
    [
      'dental-implants',
      'Dental Implants',
      'Assess the site',
      'Does an implant replace the entire tooth?',
    ],
    [
      'orthodontics',
      'Orthodontics',
      'Assess how the teeth meet',
      'Do retainers matter after treatment?',
    ],
  ];

  for (const [slug, title, step, question] of guides) {
    await page.goto(`/services/${slug}/`);
    await expect(page.getByRole('heading', { name: title, exact: true, level: 1 })).toBeVisible();
    await expect(page.getByRole('heading', { name: step, exact: true })).toBeVisible();
    const faq = page.locator('details').filter({ hasText: question });
    await faq.locator('summary').click();
    await expect(faq).toHaveAttribute('open', '');
    await page.getByRole('link', { name: 'Try booking', exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/book/\\?service=${slug}`));
    await expect(page.getByRole('radio', { name: title, exact: true })).toBeChecked();
  }
});

test('anchor scrolling and section motion respect the reduced-motion preference', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/services/teeth-cleaning/');
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'smooth');
  const progress = page.locator('.scroll-progress');
  await expect(progress).toHaveCSS('display', 'block');
  const initialProgress = await progress.evaluate((element) => getComputedStyle(element).transform);
  await page.getByRole('link', { name: 'What to expect', exact: true }).click();
  await expect(page).toHaveURL(/#visit$/);
  await expect
    .poll(() => progress.evaluate((element) => getComputedStyle(element).transform))
    .not.toBe(initialProgress);
  await expect(progress).toBeVisible();
  await expect
    .poll(() => page.locator('#visit').evaluate((element) => element.getBoundingClientRect().top))
    .toBeLessThan(140);
  await expect(page.locator('#visit')).toBeInViewport();
  const question = page.locator('.interior-questions details').last();
  await question.evaluate((element) =>
    element.scrollIntoView({ behavior: 'instant', block: 'center' }),
  );
  await expect
    .poll(() => question.evaluate((element) => element.getAnimations().length))
    .toBeGreaterThan(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
  await expect(progress).toBeHidden();
  await expect.poll(() => question.evaluate((element) => element.getAnimations().length)).toBe(0);
  await expect(question).toBeInViewport();
});

test('admin and application API endpoints have been removed', async ({ page, request }) => {
  for (const route of [
    '/admin/',
    '/api/public',
    '/api/admin/data',
    '/api/availability',
    '/api/book',
    '/api/contact',
  ])
    expect((await request.get(route)).status()).toBe(404);
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Staff sign in' })).toHaveCount(0);
});

test('search and the services dropdown navigate to real pages', async ({ page }) => {
  await page.goto('/');
  await page.locator('.service-dropdown summary').hover();
  await expect(page.locator('.dropdown-links')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.dropdown-links')).not.toBeVisible();
  await page.getByRole('button', { name: 'Search website' }).click();
  await page.getByLabel('Search services and pages').fill('implant');
  await page.locator('.search-results').getByRole('link', { name: 'Dental Implants' }).click();
  await expect(page).toHaveURL(/services\/dental-implants\/?$/);
});

test('floating navigation keeps its top spacing while scrolling on desktop and mobile', async ({
  page,
}) => {
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const header = page.locator('.header');
    const before = await header.boundingBox();
    expect(before!.y).toBeGreaterThanOrEqual(14);
    await page.evaluate(() => window.scrollTo({ top: 1800, behavior: 'instant' }));
    const after = await header.boundingBox();
    expect(Math.abs(after!.y - before!.y)).toBeLessThan(1);
    await expect(header).toBeInViewport();
    expect(
      await page
        .locator('.site-header-wrap')
        .evaluate((element) => getComputedStyle(element).position),
    ).toBe('fixed');
  }
});

test('services opens on hover, stays open across the panel and closes on pointer exit', async ({
  page,
}) => {
  await page.goto('/');
  const summary = page.locator('.service-dropdown summary');
  const dropdown = page.locator('.dropdown-links');
  await summary.hover();
  await expect(dropdown).toBeVisible();
  await dropdown.getByRole('link', { name: 'Dental Implants', exact: true }).hover();
  await expect(dropdown).toBeVisible();
  await page.mouse.move(10, 600);
  await expect(dropdown).not.toBeVisible();
  await summary.focus();
  await page.keyboard.press('ArrowDown');
  await expect(dropdown).toBeVisible();
  await expect(dropdown.getByRole('link', { name: 'All services', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dropdown).not.toBeVisible();
  await expect(summary).toBeFocused();
});

test('treatment explorer works with pointer and keyboard and opens the matching demo service', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByText('Find the right treatment', { exact: true }).click();
  const tabs = page.getByRole('tablist', { name: 'Explore care by your goal' });
  await tabs.getByRole('tab', { name: 'Replace a missing tooth', exact: true }).click();
  let panel = page.getByRole('tabpanel');
  await expect(panel.getByRole('heading', { name: 'Dental Implants', exact: true })).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.getByRole('tab', { name: 'Explore straighter teeth' })).toBeFocused();
  await expect(panel.getByRole('heading', { name: 'Orthodontics', exact: true })).toBeVisible();
  await page.keyboard.press('Home');
  await expect(tabs.getByRole('tab', { name: 'A fresher smile' })).toBeFocused();
  await expect(panel.getByRole('heading', { name: 'Teeth Cleaning', exact: true })).toBeVisible();
  await tabs.getByRole('tab', { name: 'Protect a tooth', exact: true }).click();
  panel = page.getByRole('tabpanel');
  await panel.getByRole('link', { name: 'Try the appointment demo' }).click();
  await expect(page.getByRole('radio', { name: 'Cavity Treatment', exact: true })).toBeChecked();
});

test('mobile quick links and disclosures reveal the right section without crowding the page', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.header-book-short')).toBeVisible();
  await expect(page.locator('.hero-buttons a').first()).toBeInViewport();
  const headerFrame = (await page.locator('.header').boundingBox())!;
  const aboutFrame = (await page.locator('.about-section').boundingBox())!;
  expect(aboutFrame.x).toBeCloseTo(headerFrame.x, 1);
  expect(aboutFrame.width).toBeCloseTo(headerFrame.width, 1);
  await expect(page.locator('.home-guides > details[open]')).toHaveCount(0);
  await page.getByRole('link', { name: 'Our Services', exact: true }).first().click();
  await expect(page).toHaveURL(/#home-services$/);
  await expect(page.locator('#home-services h2')).toBeInViewport();
  await page.getByText('Find the right treatment', { exact: true }).click();
  await expect(page.getByRole('tablist')).toBeVisible();
  await page.getByText('Prepare for your first visit', { exact: true }).click();
  await expect(page.getByRole('tablist')).toBeHidden();
  await expect(page.locator('#first-visit-heading')).toBeVisible();
  await page.goto('/services/');
  await page.getByRole('link', { name: 'Read the first-visit guide' }).click();
  await expect(page).toHaveURL(/#first-visit-heading$/);
  await expect(page.locator('#first-visit-heading')).toBeInViewport();
  await page.goto('/book/');
  await expect(page.getByRole('button', { name: 'Choose a time' })).toBeInViewport();
  await page.goto('/contact/');
  await expect(page.getByLabel('Full name', { exact: true })).toBeInViewport();
});

test('mobile navigation contains focus and closes on Escape and navigation', async ({ page }) => {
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
  await expect(page).toHaveURL(/\/services\/?$/);
  await expect(page.locator('.mobile-dialog')).not.toBeVisible();
});

test('booking is a browser-only thank-you interaction with no transmission or storage', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1122, height: 900 });
  const requests: string[] = [];
  page.on('request', (r) => {
    if (!['GET', 'HEAD'].includes(r.method()) || new URL(r.url()).pathname.startsWith('/api/'))
      requests.push(r.method() + ' ' + r.url());
  });
  await page.goto('/book/?service=teeth-cleaning');
  await expect(page.getByRole('radio', { name: 'Teeth Cleaning', exact: true })).toBeChecked();
  await page.getByRole('button', { name: 'Choose a time' }).click();
  await page.getByLabel('Sample date').fill('2027-01-15');
  await page.getByRole('button', { name: '11:30', exact: true }).click();
  await page.getByRole('button', { name: 'Your details' }).click();
  await page.getByLabel('Full name', { exact: true }).fill('Temporary Guest');
  await page.getByLabel('Email address').fill('temporary@example.test');
  await page.getByRole('button', { name: 'Review demo' }).click();
  await expect(page.getByRole('definition').filter({ hasText: 'Temporary Guest' })).toBeVisible();
  await page.getByRole('button', { name: 'Submit demo' }).click();
  await expect(page.getByRole('heading', { name: 'Thank you!', exact: true })).toBeVisible();
  await expect(page.getByRole('status')).toContainText('no information was sent or saved');
  expect(requests).toEqual([]);
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
  expect(await page.context().cookies()).toEqual([]);
  await page.reload();
  await expect(page.getByRole('button', { name: 'Choose a time' })).toBeVisible();
  await expect(page.getByText('Temporary Guest')).toHaveCount(0);
});

test('contact shows thank you without sending, storing or retaining submitted details', async ({
  page,
}) => {
  const writes: string[] = [];
  page.on('request', (r) => {
    if (!['GET', 'HEAD'].includes(r.method()) || new URL(r.url()).pathname.startsWith('/api/'))
      writes.push(r.url());
  });
  await page.goto('/contact/');
  await page.getByLabel('Full name', { exact: true }).fill('Temporary Contact');
  await page.getByLabel('Your message').fill('Trying this frontend demonstration only.');
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Thank you!', exact: true })).toBeVisible();
  await expect(page.getByRole('status')).toContainText('No message was sent or saved');
  expect(writes).toEqual([]);
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
  expect(await page.context().cookies()).toEqual([]);
  await page.getByRole('button', { name: 'Try the demo again' }).click();
  await expect(page.getByLabel('Full name', { exact: true })).toHaveValue('Demo Visitor');
  await page.reload();
  await expect(page.getByRole('heading', { name: 'How can we help?' })).toBeVisible();
});

test('form validation and FAQ interactions work without a backend', async ({ page }) => {
  await page.goto('/contact/');
  await page.getByLabel('Email address').fill('not-an-email');
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Thank you!', exact: true })).toHaveCount(0);
  expect(
    await page.getByLabel('Email address').evaluate((el: HTMLInputElement) => el.validity.valid),
  ).toBe(false);
  await page.goto('/');
  const faq = page.locator('.faq-list details').first();
  await faq.locator('summary').click();
  await expect(faq).toHaveAttribute('open', '');
  await expect(faq.locator('p')).toContainText('Nothing is sent or saved');
});

test('automated accessibility checks pass on the homepage and dummy forms', async ({ page }) => {
  for (const route of ['/', '/book/', '/contact/']) {
    await page.goto(route);
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      result.violations,
      JSON.stringify(
        result.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
      ),
    ).toEqual([]);
  }
});

test('welcome intro skips, repeats only once per session, and respects reduced motion', async ({
  browser,
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('.intro')).not.toBeVisible();
  const context = await browser.newContext({
    baseURL: 'http://127.0.0.1:3100',
    reducedMotion: 'no-preference',
    viewport: { width: 1280, height: 900 },
  });
  const animated = await context.newPage();
  const errors: string[] = [];
  animated.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  await animated.goto('/');
  await expect(animated.getByRole('dialog', { name: 'Welcome to Lumora' })).toBeVisible();
  await animated.getByRole('button', { name: 'Skip intro' }).click();
  await expect(animated.locator('.intro')).not.toBeVisible();
  await animated.reload();
  await expect(animated.locator('.intro')).not.toBeVisible();
  expect(errors).toEqual([]);
  await context.close();
});
