import { test, expect } from '@playwright/test';

test.describe('SEO, Metadata, Structured Data & Robots/Sitemap', () => {
  test('Homepage has full SEO tags, Open Graph, and Structured Data', async ({ page }) => {
    await page.goto('/');

    // Title & Meta Description
    await expect(page).toHaveTitle(/Gunasekaran Selvarasu – Senior Fullstack Developer/i);
    const description = page.locator('meta[name="description"]');
    await expect(description).toHaveAttribute('content', /Senior Fullstack Developer & AWS Certified Practitioner/i);

    // Canonical link
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute('href', 'https://guna.dev/');

    // Open Graph
    const ogTitle = page.locator('meta[property="og:title"]');
    await expect(ogTitle).toHaveAttribute('content', /Gunasekaran Selvarasu/i);
    const ogImage = page.locator('meta[property="og:image"]');
    await expect(ogImage).toHaveAttribute('content', /og-image\.png/);

    // Twitter Card
    const twitterCard = page.locator('meta[name="twitter:card"]');
    await expect(twitterCard).toHaveAttribute('content', 'summary_large_image');

    // Structured Data JSON-LD
    const jsonLdScripts = page.locator('script[type="application/ld+json"]');
    const jsonText = await jsonLdScripts.first().textContent();
    expect(jsonText).toBeTruthy();

    const data = JSON.parse(jsonText!);
    expect(data['@context']).toBe('https://schema.org');
    expect(data['@graph']).toBeDefined();

    const types = data['@graph'].map((item: any) => item['@type']);
    expect(types).toContain('WebSite');
    expect(types).toContain('ProfilePage');
    expect(types).toContain('Person');
    expect(types).toContain('ItemList');
  });

  test('Sitemap.xml is valid XML and contains all routes', async ({ request }) => {
    const response = await request.get('/sitemap.xml');
    expect(response.status()).toBe(200);

    const text = await response.text();
    expect(text).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(text).toContain('<urlset');
    expect(text).toContain('https://guna.dev/');
    expect(text).not.toContain('/blog');
  });

  test('Robots.txt allows crawlers and specifies sitemap URL', async ({ request }) => {
    const response = await request.get('/robots.txt');
    expect(response.status()).toBe(200);

    const text = await response.text();
    expect(text).toContain('User-Agent: *');
    expect(text).toContain('Allow: /');
    expect(text).toContain('Sitemap: https://guna.dev/sitemap.xml');
  });

  test('Custom 404 page displays branded error message and navigation links', async ({ page }) => {
    await page.goto('/404.html');

    await expect(page.getByText('404')).toBeVisible();
    await expect(page.getByText('Page Not Found')).toBeVisible();

    const homeLink = page.getByRole('link', { name: /Back Home/i });
    await expect(homeLink).toBeVisible();
    await homeLink.click();

    await expect(page).toHaveURL(/\/$/);
  });

  test('Every icon and the social image loads', async ({ page, request }) => {
    await page.goto('/');
    const linked = await page.locator('link[rel="icon"], link[rel="apple-touch-icon"]').evaluateAll((links) => links.map((link) => link.getAttribute('href')!));
    expect(linked.some((href) => href.includes('favicon.ico'))).toBe(true);

    const manifest = await (await request.get('/site.webmanifest')).json();
    const files = [...linked, ...manifest.icons.map((icon: { src: string }) => icon.src), '/og-image.png'];
    for (const file of files) {
      const response = await request.get(file);
      expect(response.status(), file).toBe(200);
      expect(response.headers()['content-type'], file).toContain('image/');
    }
  });
});
