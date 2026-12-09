import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// WCAG 2.2 AAA plus best practice (PLAYBOOK section 15), at phone and wide-screen sizes.
const TAGS = ['wcag2a', 'wcag2aa', 'wcag2aaa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const SIZES = [{ name: 'phone', width: 390, height: 844 }, { name: 'wide', width: 1280, height: 900 }];
const SHOTS = process.env.SCREENSHOTS === '1';

async function check(page: Page, label: string) {
  await page.evaluate(() => document.fonts.ready);
  const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  const summary = violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
  expect(summary, `${label} accessibility problems`).toEqual([]);
  // No sideways scrolling
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `${label} scrolls sideways`).toBe(true);
  if (SHOTS) await page.screenshot({ path: `screenshots/${label}.png`, fullPage: true });
}

const signIn = (page: Page) => page.evaluate(() => localStorage.setItem('e2e:user',
  JSON.stringify({ uid: 'test-user', email: 'learner@example.com', name: null, method: 'password' })));
const acceptCookies = (page: Page) => page.evaluate(() => localStorage.setItem('kit:analytics-consent', 'denied'));

for (const size of SIZES) {
  test.describe(size.name, () => {
    test.use({ viewport: { width: size.width, height: size.height } });

    for (const [path, name] of [['/', 'home'], ['/privacy', 'privacy'], ['/account', 'sign-in'], ['/feedback', 'feedback-guest'], ['/settings', 'settings'], ['/lessons', 'lessons'], ['/lessons/m1-l1-anatomical-position', 'lesson'], ['/lessons/m5-l1-neck-shoulders-arms', 'lesson-m5'], ['/review', 'review'], ['/nowhere', 'not-found']]) {
      test(`${name} page with the cookie bar`, async ({ page }) => {
        await page.goto(path);
        await expect(page.getByRole('button', { name: 'Yep, fine with me' })).toBeVisible();
        await check(page, `${size.name}-${name}`);
      });
    }

    test('sign-in form errors and the password-free option', async ({ page }) => {
      await page.goto('/'); await acceptCookies(page); await page.goto('/account');
      await page.getByRole('button', { name: 'Sign in', exact: true }).click();
      await expect(page.getByRole('alert').first()).toBeVisible();
      await page.getByText('Sign in without a password').click();
      await check(page, `${size.name}-sign-in-errors`);
    });

    test('signed-in account page and delete account', async ({ page }) => {
      await page.goto('/'); await acceptCookies(page); await signIn(page); await page.goto('/account');
      await expect(page.getByText('learner@example.com')).toBeVisible();
      await check(page, `${size.name}-account`);
      await page.getByRole('button', { name: 'Delete my account' }).click();
      await page.getByRole('button', { name: 'Delete my account' }).click();
      await expect(page.getByRole('alert')).toHaveText('Type delete to confirm');
      await check(page, `${size.name}-delete-account`);
      await page.getByLabel('Type delete to confirm').fill('delete');
      await page.getByLabel('Your password').fill('a-long-password');
      await page.getByRole('button', { name: 'Delete my account' }).click();
      await expect(page.getByText('Your account and saved progress have been deleted')).toBeVisible();
    });

    test('accessibility settings and the body map', async ({ page }) => {
      await page.goto('/'); await acceptCookies(page); await page.goto('/settings');
      const sw = (name: string) => page.getByRole('switch', { name });
      await page.getByRole('button', { name: 'Left biceps brachii, anterior view' }).click();
      await expect(page.getByRole('heading', { name: 'Left biceps brachii, anterior view' })).toBeVisible();
      await check(page, `${size.name}-settings-default-stripes`);

      await sw('Patterns on highlights').click();
      await expect(sw('Patterns on highlights')).toHaveAttribute('aria-checked', 'false');
      await check(page, `${size.name}-settings-patterns-off`);
      await sw('Patterns on highlights').click();

      await sw('Show biarticular muscles').click();
      await sw('Call them attention-seekers').click();
      await page.getByRole('button', { name: 'Left rectus femoris, anterior view, biarticular (attention-seeker)' }).click();
      await expect(page.getByText('crosses the hip and knee')).toBeVisible();
      await check(page, `${size.name}-settings-biarticular-dots`);

      await sw('Dyslexia-friendly text').click();
      await expect(page.locator('html')).toHaveAttribute('data-dyslexia', 'true');
      expect(await page.evaluate(() => getComputedStyle(document.body).fontFamily)).toContain('OpenDyslexic');
      await page.reload();
      await expect(sw('Dyslexia-friendly text')).toHaveAttribute('aria-checked', 'true');
      await check(page, `${size.name}-settings-dyslexia`);
    });

    test('muscles work with the keyboard', async ({ page }) => {
      await page.goto('/'); await acceptCookies(page); await page.goto('/settings');
      await page.getByRole('button', { name: 'Right vastus lateralis, anterior view' }).focus();
      await page.keyboard.press('Enter');
      await expect(page.getByRole('heading', { name: 'Right vastus lateralis, anterior view' })).toBeVisible();
    });

    test('signed-in feedback form with an error', async ({ page }) => {
      await page.goto('/'); await acceptCookies(page); await signIn(page); await page.goto('/feedback');
      await page.getByRole('button', { name: 'Send' }).click();
      await expect(page.locator('.kit-error-summary')).toBeFocused();
      await check(page, `${size.name}-feedback-error`);
      await page.getByLabel('Your message').fill('The footer link works nicely');
      await page.getByRole('button', { name: 'Send' }).click();
      await expect(page.getByText('Thank you. Your message has been sent.')).toBeVisible();
    });
  });
}

test('Google Analytics loads only after consent', async ({ page }) => {
  const gaRequests: string[] = [];
  await page.route('https://www.googletagmanager.com/**', (r) => { gaRequests.push(r.request().url()); return r.abort(); });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(gaRequests).toEqual([]);
  await page.getByRole('button', { name: 'Yep, fine with me' }).click();
  await expect.poll(() => gaRequests.length).toBe(1);
  await expect(page.getByRole('status').filter({ hasText: 'accepted analytics cookies' })).toBeAttached();
});

test('footer reopens the cookie bar', async ({ page }) => {
  await page.goto('/'); await acceptCookies(page); await page.reload();
  await expect(page.getByRole('button', { name: 'No thanks' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Change cookie settings' }).click();
  await expect(page.getByRole('button', { name: 'No thanks' })).toBeVisible();
});

test('skip link, manifest and service worker are in place', async ({ page, request }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused();
  const manifest = await (await request.get('/manifest.webmanifest')).json();
  expect(manifest.icons.map((i: { purpose?: string }) => i.purpose ?? 'any')).toContain('maskable');
  for (const icon of ['/icon-192.png', '/icon-512.png', '/icon-maskable-512.png', '/apple-touch-icon.png']) expect((await request.get(icon)).ok()).toBe(true);
  const sw = await (await request.get('/sw.js')).text();
  expect(sw).not.toContain('__BUILD_VERSION__');
  await expect.poll(() => page.evaluate(async () => !!(await navigator.serviceWorker.getRegistration()))).toBe(true);
});
