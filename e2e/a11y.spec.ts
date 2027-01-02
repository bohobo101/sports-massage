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

for (const size of SIZES) {
  test.describe(size.name, () => {
    test.use({ viewport: { width: size.width, height: size.height } });

    for (const [path, name] of [['/', 'home'], ['/privacy', 'privacy'], ['/account', 'sign-in'], ['/feedback', 'feedback-guest'], ['/settings', 'settings'], ['/lessons', 'lessons'], ['/lessons/m1-l1-anatomical-position', 'lesson'], ['/lessons/m5-l1-neck-shoulders-arms', 'lesson-m5'], ['/lessons/m22-l1-movement-legs', 'lesson-m22'], ['/practise', 'practise'], ['/review', 'review'], ['/muscle-cards', 'muscle-cards'], ['/mnemonics', 'mnemonics'], ['/mix-ups', 'mix-ups'], ['/favourites', 'favourites'], ['/nowhere', 'not-found']]) {
      test(`${name} page, with no cookie bar`, async ({ page }) => {
        await page.goto(path);
        await expect(page.getByRole('button', { name: 'Yep, fine with me' })).toHaveCount(0);
        await check(page, `${size.name}-${name}`);
      });
    }

    test('menu open: Feedback is inside it and the page still passes', async ({ page }) => {
      await page.goto('/');
      // The button's name changes from Menu to Close when open, so find it by its control, not its name.
      const menu = page.locator('button[aria-controls="kit-menu"]');
      await expect(menu).toHaveAttribute('aria-expanded', 'false');
      await menu.click();
      await expect(menu).toHaveAttribute('aria-expanded', 'true');
      await expect(page.locator('#kit-menu').getByRole('link', { name: 'Feedback' })).toBeVisible();
      await check(page, `${size.name}-menu-open`);
      await page.keyboard.press('Escape');
      await expect(menu).toHaveAttribute('aria-expanded', 'false');
    });

    test('lesson list links are 44px tall', async ({ page }) => {
      await page.goto('/modules/1');
      const heights = await page.locator('.lesson-rows li > a').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().height));
      expect(Math.min(...heights)).toBeGreaterThanOrEqual(44);
    });

    test('report this fact opens, sends and passes', async ({ page }) => {
      await page.goto('/'); await signIn(page);
      await page.goto('/lessons/m1-l1-anatomical-position');
      await page.getByRole('button', { name: /^Report this fact/ }).first().click();
      await expect(page.getByRole('group', { name: 'What is wrong?' }).first()).toBeVisible();
      await check(page, `${size.name}-report-fact`);
      await page.getByRole('button', { name: 'Send report' }).click();
      await expect(page.getByText('Becks will check this section')).toBeVisible();
      await check(page, `${size.name}-report-fact-sent`);
    });

    test('save a lesson and a section as favourites, then unsave', async ({ page }) => {
      await page.goto('/modules/1');
      await page.getByRole('button', { name: /^Favourite, / }).first().click();
      await expect(page.getByRole('button', { name: /^Favourite, / }).first()).toHaveAttribute('aria-pressed', 'true');
      await page.goto('/lessons/m1-l1-anatomical-position');
      await page.getByRole('button', { name: /^Favourite, / }).first().click();
      await page.goto('/favourites');
      await expect(page.getByRole('heading', { name: 'Saved lessons' })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Saved sections' })).toBeVisible();
      await check(page, `${size.name}-favourites-saved`);
      await page.getByRole('button', { name: /^Favourite, / }).first().click();
    });

    test('sign-in form errors and the password-free option', async ({ page }) => {
      await page.goto('/'); await page.goto('/account');
      await page.getByRole('button', { name: 'Sign in', exact: true }).click();
      await expect(page.getByRole('alert').first()).toBeVisible();
      await page.getByText('Sign in without a password').click();
      await check(page, `${size.name}-sign-in-errors`);
    });

    test('signed-in account page and delete account', async ({ page }) => {
      await page.goto('/'); await signIn(page); await page.goto('/account');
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
      await page.goto('/'); await page.goto('/settings');
      const sw = (name: string) => page.getByRole('switch', { name });
      await page.getByRole('button', { name: 'Left biceps brachii, anterior view' }).click();
      await expect(page.getByRole('heading', { name: 'Left biceps brachii, anterior view' })).toBeVisible();
      await check(page, `${size.name}-settings-default-stripes`);

      await page.getByRole('button', { name: 'Left rectus femoris, anterior view, biarticular (attention-seeker)' }).click();
      await expect(page.getByText('crosses the hip and knee')).toBeVisible();
      await check(page, `${size.name}-settings-biarticular-dots`);

      await sw('Dyslexia-friendly text').click();
      await expect(page.locator('html')).toHaveAttribute('data-dyslexia', 'true');
      expect(await page.evaluate(() => getComputedStyle(document.body).fontFamily)).toContain('Atkinson Hyperlegible');
      await page.reload();
      await expect(sw('Dyslexia-friendly text')).toHaveAttribute('aria-checked', 'true');
      await check(page, `${size.name}-settings-dyslexia`);
    });

    test('muscles work with the keyboard', async ({ page }) => {
      await page.goto('/'); await page.goto('/settings');
      await page.getByRole('button', { name: 'Right vastus lateralis, anterior view' }).focus();
      await page.keyboard.press('Enter');
      await expect(page.getByRole('heading', { name: 'Right vastus lateralis, anterior view' })).toBeVisible();
    });

    test('signed-in feedback form with an error', async ({ page }) => {
      await page.goto('/'); await signIn(page); await page.goto('/feedback');
      await page.getByRole('button', { name: 'Send' }).click();
      await expect(page.locator('.kit-error-summary')).toBeFocused();
      await check(page, `${size.name}-feedback-error`);
      await page.getByLabel('Your message').fill('The footer link works nicely');
      await page.getByRole('button', { name: 'Send' }).click();
      await expect(page.getByText('Thank you. Your message has been sent.')).toBeVisible();
    });
  });
}

test('the cookieless Cloudflare beacon loads, and no cookie bar appears', async ({ page }) => {
  const beaconRequests: string[] = [];
  await page.route('https://static.cloudflareinsights.com/**', (r) => { beaconRequests.push(r.request().url()); return r.abort(); });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await expect.poll(() => beaconRequests.length).toBe(1);
  await expect(page.getByRole('button', { name: 'No thanks' })).toHaveCount(0);
});

test('skip link, manifest and service worker are in place', async ({ page, request }) => {
  await page.goto('/');
  // Wait for React to draw the link before the first Tab, or the key press can land before it exists.
  const skip = page.getByRole('link', { name: 'Skip to main content' });
  await expect(skip).toBeAttached();
  await page.keyboard.press('Tab');
  await expect(skip).toBeFocused();
  const manifest = await (await request.get('/manifest.webmanifest')).json();
  expect(manifest.icons.map((i: { purpose?: string }) => i.purpose ?? 'any')).toContain('maskable');
  for (const icon of ['/icon-192.png', '/icon-512.png', '/icon-maskable-512.png', '/apple-touch-icon.png']) expect((await request.get(icon)).ok()).toBe(true);
  const sw = await (await request.get('/sw.js')).text();
  expect(sw).not.toContain('__BUILD_VERSION__');
  await expect.poll(() => page.evaluate(async () => !!(await navigator.serviceWorker.getRegistration()))).toBe(true);
});
