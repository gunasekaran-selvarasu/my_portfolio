import { test, expect } from '@playwright/test';

test.describe('Homepage Functionality & Interactions', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Hero section renders name, role, credentials and avatar', async ({ page }) => {
    // Check main headline
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
    await expect(heading).toContainText('Senior Fullstack Developer');

    await expect(heading).toContainText('Gunasekaran Selvarasu');

    // Check credentials inside #about
    const heroSection = page.locator('#about');
    for (const [value, label] of [['5+', 'years'], ['16+', 'projects'], ['AWS', 'certified']]) {
      await expect(heroSection.locator('dl > div', { hasText: label })).toContainText(value);
    }

    // Check Avatar Profile Image
    const profileImg = page.getByRole('img', { name: 'Gunasekaran Selvarasu' });
    await expect(profileImg).toBeVisible();
  });

  test('Hero CTA buttons scroll to proper page anchors', async ({ page }) => {
    // Click See all projects
    const viewWorkBtn = page.getByRole('button', { name: 'See all projects' });
    await expect(viewWorkBtn).toBeVisible();
    await viewWorkBtn.click();
    await page.waitForTimeout(1000);

    const projectsSection = page.locator('#projects');
    await expect(projectsSection).toBeInViewport();

    // Click Get in Touch
    const contactBtn = page.locator('#about').getByRole('button', { name: 'Get in touch' });
    await expect(contactBtn).toBeVisible();
    await contactBtn.click();
    await page.waitForTimeout(1000);

    const contactSection = page.locator('#contact');
    await expect(contactSection).toBeInViewport();
  });

  test('Skills section displays key competencies', async ({ page }) => {
    const skillsSection = page.locator('#skills');
    await expect(skillsSection).toBeVisible();

    await expect(skillsSection.getByText('React.js', { exact: true }).first()).toBeVisible();
    await expect(skillsSection.getByText('Next.js (SSR)', { exact: true }).first()).toBeVisible();
    await expect(skillsSection.getByText('TypeScript', { exact: true }).first()).toBeVisible();
    await expect(skillsSection.getByText('MongoDB', { exact: true }).first()).toBeVisible();
  });

  test('Experience section expands and collapses position details', async ({ page }) => {
    const experienceSection = page.locator('#experience');
    await expect(experienceSection).toBeVisible();

    // The first item (current role at Sirasoft) is expanded by default
    await expect(experienceSection.getByText('Sirasoft Consultancy Pvt Ltd')).toBeVisible();
    await expect(experienceSection.getByText('Sep 2026 – Present')).toBeVisible();
    await expect(experienceSection.getByRole('link', { name: /Visit FSqlStudio/i })).toHaveAttribute('href', 'https://fsql.sirasoft.tech/');

    // Expanding the previous role collapses the current one
    await experienceSection.getByRole('button', { name: /Doodleblue Innovations/i }).click();
    await expect(page.getByText('Headed full-stack squads')).toBeVisible();
    await expect(experienceSection.getByRole('link', { name: /Visit FSqlStudio/i })).toHaveCount(0);

    // Click the W2S Solutions item to expand
    const w2sButton = page.getByRole('button', { name: /Software Developer at W2S Solutions/i });
    if (await w2sButton.isVisible()) {
      await w2sButton.click();
      await expect(page.getByText('Architected full-featured cloud SaaS applications')).toBeVisible();
    }
  });

  test('Project tabs filter the cards by type', async ({ page }) => {
    const section = page.locator('#projects');
    const titles = section.getByRole('heading', { level: 3 });
    const tab = (name: RegExp) => section.getByRole('tab', { name });

    // Six cards first, the rest on request
    await expect(tab(/^All/)).toHaveAttribute('aria-selected', 'true');
    await expect(titles).toHaveCount(6);
    await section.getByRole('button', { name: 'Show all 16 projects' }).click();
    await expect(titles).toHaveCount(16);

    // Current product links to its site and has no source link
    await expect(section.getByRole('link', { name: /Visit site: FSqlStudio/ })).toHaveAttribute('href', 'https://fsql.sirasoft.tech/');
    await expect(section.getByRole('link', { name: /Source code: FSqlStudio/ })).toHaveCount(0);

    // Each tab shows as many cards as its number says
    for (const [name, count] of [[/SaaS/, 3], [/E-Commerce/, 4], [/Dashboards/, 3], [/Websites/, 6]] as const) {
      await tab(name).click();
      await expect(tab(name)).toHaveAttribute('aria-selected', 'true');
      await expect(tab(name)).toContainText(String(count));
      await expect(titles).toHaveCount(count);
    }
  });

  test('Project tabs work with the keyboard', async ({ page }) => {
    const section = page.locator('#projects');
    await section.getByRole('tab', { name: /^All/ }).focus();
    await page.keyboard.press('ArrowRight');
    await expect(section.getByRole('tab', { name: /SaaS/ })).toBeFocused();
    await expect(section.getByRole('tabpanel', { name: /SaaS/ })).toBeVisible();
    await page.keyboard.press('End');
    await expect(section.getByRole('tab', { name: /Websites/ })).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(section.getByRole('tab', { name: /^All/ })).toHaveAttribute('aria-selected', 'true');
  });

  test('Theme follows the system setting, then remembers the switch', async ({ page }) => {
    const html = page.locator('html');
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.reload();
    await expect(html).toHaveClass(/\bdark\b/);

    await page.getByRole('button', { name: 'Switch between light and dark theme' }).click();
    await expect(html).not.toHaveClass(/\bdark\b/);
    await page.reload();
    await expect(html).not.toHaveClass(/\bdark\b/);
  });

  test('Contact section handles email copying and form input interactions', async ({ page, context }) => {
    // Grant clipboard permissions
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);

    const contactSection = page.locator('#contact');
    await contactSection.scrollIntoViewIfNeeded();

    // Test Copy Email Card
    const copyEmailCard = contactSection.locator('[aria-label*="Click to copy email address"]');
    await expect(copyEmailCard).toBeVisible();
    await copyEmailCard.click();

    // Verify copy state triggers checkmark feedback icon
    await expect(copyEmailCard.getByTestId('email-copied')).toBeVisible();

    // Test Form Inputs
    const nameInput = page.locator('#name');
    const emailInput = page.locator('#email');
    const messageInput = page.locator('#message');

    await nameInput.fill('Alex Johnson');
    await emailInput.fill('alex@example.com');
    await messageInput.fill('Looking forward to discussing a fullstack Next.js project.');

    await expect(nameInput).toHaveValue('Alex Johnson');
    await expect(emailInput).toHaveValue('alex@example.com');

    // Click security verification button to trigger reCAPTCHA container
    const secButton = contactSection.getByRole('button', { name: /Click to activate reCAPTCHA security verification/i });
    if (await secButton.isVisible()) {
      await secButton.click();
      await expect(page.locator('.g-recaptcha, iframe[src*="recaptcha"], [class*="recaptcha"]')).toBeAttached();
    }
  });

  test('Back to top button does not cover the footer links', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
    const button = page.locator('.back-to-top.is-shown');
    await expect(button).toBeVisible();
    const lastLink = page.locator('footer a').last();
    await expect(async () => {
      const link = (await lastLink.boundingBox())!;
      const top = (await button.boundingBox())!;
      const apart = link.y + link.height <= top.y || link.x + link.width <= top.x;
      expect(apart).toBe(true);
    }).toPass({ timeout: 5000 });
  });
});
