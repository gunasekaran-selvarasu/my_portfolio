import { test, expect } from '@playwright/test';

test.describe('Global Navigation & Menu Interactions', () => {
  test('Header transitions styling upon page scroll', async ({ page }) => {
    await page.goto('/');
    const header = page.locator('header');

    // Initially transparent or un-scrolled
    await expect(header).toBeVisible();

    // Scroll down 200px
    await page.evaluate(() => window.scrollTo(0, 200));
    await page.waitForTimeout(300);

    // Verify scrolled header backdrop blur style applied
    await expect(header).toHaveClass(/backdrop-blur/);
  });

  test('Desktop navigation scrolls to the selected section', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Desktop navigation only');

    await page.goto('/');

    const contactNav = page.locator('nav[aria-label="Desktop Main Navigation"]').getByRole('link', { name: 'Contact' });
    await contactNav.click();

    const contactSection = page.locator('#contact');
    await expect(contactSection).toBeInViewport();
  });

  test('Logo click scrolls to top on homepage', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.scrollTo({ top: 1000, behavior: 'instant' }));
    await page.waitForTimeout(300);

    const logo = page.locator('a[aria-label="Gunasekaran Selvarasu Portfolio Homepage"]');
    await logo.click();

    // Smooth scroll can take a few frames
    await expect.poll(async () => page.evaluate(() => window.scrollY), {
      timeout: 3000,
      intervals: [100, 200, 300],
    }).toBeLessThan(100);
  });

  test('Mobile drawer menu opens, navigates, and responds to Escape key', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Mobile drawer menu only');

    await page.goto('/');

    const menuButton = page.locator('button[aria-label="Toggle navigation menu"]');
    await expect(menuButton).toBeVisible();

    // Open mobile menu
    await menuButton.click();
    const mobileNav = page.locator('#mobile-menu');
    await expect(mobileNav).toBeVisible();

    // Slides in from the left edge and covers the full height
    await expect.poll(async () => (await mobileNav.boundingBox())?.x).toBe(0);
    const box = (await mobileNav.boundingBox())!;
    const viewport = page.viewportSize()!;
    expect(box.y).toBe(0);
    expect(box.height).toBe(viewport.height);
    expect(box.width).toBeLessThan(viewport.width);

    // Close with the close button, then by tapping outside the drawer
    await mobileNav.getByRole('button', { name: 'Close navigation menu' }).click();
    await expect(mobileNav).not.toBeVisible();
    await menuButton.click();
    await expect(mobileNav).toBeVisible();
    await page.getByTestId('mobile-menu-backdrop').click({ position: { x: viewport.width - 10, y: 300 } });
    await expect(mobileNav).not.toBeVisible();
    await menuButton.click();
    await expect(mobileNav).toBeVisible();

    // Close on Escape key
    await page.keyboard.press('Escape');
    await expect(mobileNav).not.toBeVisible();

    // Reopen and navigate to a section
    await menuButton.click();
    await expect(mobileNav).toBeVisible();

    const contactLink = mobileNav.getByRole('link', { name: 'Contact' });
    await contactLink.click();

    await expect(mobileNav).not.toBeVisible();
    await expect(page.locator('#contact')).toBeInViewport();
  });
});
