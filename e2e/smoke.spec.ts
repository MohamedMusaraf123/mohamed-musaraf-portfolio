import { expect, test } from '@playwright/test';

const EMAIL = 'mohamedmuj123@gmail.com';
const SECTIONS = ['work', 'journey', 'about', 'contact'] as const;

test.describe('portfolio smoke', () => {
  test('page loads with a single h1 and SEO basics', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));

    await page.goto('/');

    await expect(page).toHaveTitle(/Mohamed Musaraf T/);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText('sync in real time');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Full Stack Developer/);
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
    for (const id of SECTIONS) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
    expect(errors, 'no uncaught JS errors').toEqual([]);
  });

  test('nav anchors scroll to their sections', async ({ page, isMobile }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Primary' });

    for (const id of SECTIONS) {
      if (isMobile) {
        const menu = nav.getByRole('button', { name: /menu/i });
        await menu.click();
        await expect(menu).toHaveAttribute('aria-expanded', 'true');
      }
      const label = id[0].toUpperCase() + id.slice(1);
      await nav.getByRole('link', { name: label, exact: true }).click();

      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`#${id}`)).toBeInViewport();
    }
  });

  test('email links point to the right address', async ({ page }) => {
    await page.goto('/');
    const emailLinks = page.locator('a[href^="mailto:"]');

    await expect(emailLinks.first()).toBeVisible();
    const hrefs = await emailLinks.evaluateAll((els) => els.map((a) => a.getAttribute('href')));
    expect(hrefs.length).toBeGreaterThanOrEqual(2); // hero + contact banner
    for (const href of hrefs) expect(href).toBe(`mailto:${EMAIL}`);
  });

  // These tests run against the production build, where missing facts are left out
  // (they only show as amber placeholders under `npm start`).
  test('the production build shows no placeholders and no empty headings', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.todo')).toHaveCount(0);
    await expect(page.locator('.btn--todo')).toHaveCount(0);
    const emptyHeadings = await page
      .locator('h1, h2, h3, h4')
      .evaluateAll((els) => els.filter((el) => el.textContent?.trim() === '').length);
    expect(emptyHeadings).toBe(0);
  });

  test('profile links point to the real profiles', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('a[href="https://github.com/MohamedMusaraf123"]').first()).toBeVisible();
    await expect(page.locator('a[href^="https://drive.google.com/file/d/1NDuLncEUa78NaxpHfqfQXs0F4worqKTb"]').first()).toBeVisible();
  });
});
