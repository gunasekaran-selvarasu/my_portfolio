import { test, expect } from '@playwright/test';

test.describe('Animations', () => {
  test('Blocks waiting to slide in do not widen the page', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-effects', 'ready');

    // Compare with the set viewport: phone browsers grow innerWidth to fit content that is too wide
    const width = page.viewportSize()!.width;
    expect(await page.evaluate(() => Math.max(innerWidth, document.documentElement.scrollWidth))).toBeLessThanOrEqual(width);
  });

  test('Sections fade in when scrolled to', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    const heading = page.locator('#contact [data-reveal]').first();
    await expect(heading).toHaveCSS('opacity', '0');
    await heading.scrollIntoViewIfNeeded();
    await expect(heading).toHaveCSS('opacity', '1');
  });

  test('Custom cursor follows a mouse and stays off on touch screens', async ({ page, isMobile }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-effects', 'ready');
    await page.mouse.move(200, 200);
    await page.mouse.move(240, 240, { steps: 3 });
    await expect(page.getByTestId('cursor-ring')).toHaveCSS('opacity', isMobile ? '0' : '1');
  });

  test('Cards tilt smoothly under the mouse and settle back', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Tilt needs a mouse');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    const card = page.locator('#cloud [data-tilt]').first();
    await card.scrollIntoViewIfNeeded();
    await expect(card).toHaveCSS('opacity', '1');

    // Record the tilt on every frame while the mouse jumps to one corner
    await card.evaluate((element) => {
      const angles: number[] = [];
      Object.assign(window, { angles });
      const record = () => {
        angles.push(Number(/rotateY\((-?[\d.]+)deg/.exec((element as HTMLElement).style.transform)?.[1] ?? 0));
        requestAnimationFrame(record);
      };
      record();
    });
    const box = (await card.boundingBox())!;
    await page.mouse.move(box.x + 12, box.y + box.height / 2);
    await expect.poll(() => page.evaluate(() => (window as unknown as { angles: number[] }).angles.at(-1))).toBeGreaterThan(2);

    // It must pass through in-between angles instead of jumping there in one frame
    const steps = await page.evaluate(() => new Set((window as unknown as { angles: number[] }).angles.filter((a) => a > 0.05 && a < 2)).size);
    expect(steps).toBeGreaterThan(2);

    await page.mouse.move(2, 2);
    await expect.poll(() => card.evaluate((element) => (element as HTMLElement).style.transform)).toBe('');
  });

  test('Hero photo shifts its layers with the mouse, and stays still for reduced motion', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Tilt needs a mouse');
    for (const reducedMotion of ['no-preference', 'reduce'] as const) {
      await page.emulateMedia({ reducedMotion });
      await page.goto('/');
      await expect(page.locator('html')).toHaveAttribute('data-effects', 'ready');
      const photo = page.locator('[data-tilt="depth"]');
      const box = (await photo.boundingBox())!;
      await page.mouse.move(box.x + 30, box.y + box.height / 2);
      const shift = () => photo.evaluate((element) => Number((element as HTMLElement).style.getPropertyValue('--tilt-y')));
      if (reducedMotion === 'reduce') {
        await page.waitForTimeout(300);
        expect(await shift()).toBe(0);
      } else {
        await expect.poll(shift).toBeGreaterThan(3);
        await page.mouse.move(2, 2);
        await expect.poll(() => photo.evaluate((element) => (element as HTMLElement).style.cssText)).toBe('');
      }
    }
  });

  test('Reduced motion turns every animation off and hides nothing', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-effects', 'ready');
    expect(await page.evaluate(() => document.getAnimations().filter((a) => a instanceof CSSAnimation).length)).toBe(0);
    await expect(page.locator('#contact [data-reveal]').first()).toHaveCSS('opacity', '1');
  });
});
