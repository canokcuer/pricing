// @ts-check
const { test, expect, devices } = require('@playwright/test');

/**
 * Mobile Responsiveness E2E Tests
 * Tests display on various mobile viewports
 */

test.describe('Mobile Display', () => {
  test.describe('iPhone 13 (390px)', () => {
    test.use({ ...devices['iPhone 13'] });

    test('should display all tiers vertically stacked', async ({ page }) => {
      await page.goto('/');

      const tiers = page.locator('.qb-tier');
      await expect(tiers).toHaveCount(3);

      // Check they're stacked (each below the previous)
      const tier1Box = await page.locator('[data-tier="1"]').boundingBox();
      const tier2Box = await page.locator('[data-tier="2"]').boundingBox();
      const tier3Box = await page.locator('[data-tier="3"]').boundingBox();

      if (tier1Box && tier2Box && tier3Box) {
        expect(tier2Box.y).toBeGreaterThan(tier1Box.y);
        expect(tier3Box.y).toBeGreaterThan(tier2Box.y);
      }
    });

    test('should fit within viewport width', async ({ page }) => {
      await page.goto('/');

      const container = page.locator('.qb-container');
      const box = await container.boundingBox();

      if (box) {
        expect(box.width).toBeLessThanOrEqual(390);
      }
    });

    test('badges should be visible', async ({ page }) => {
      await page.goto('/');

      const badge = page.locator('.qb-badge').first();
      await expect(badge).toBeVisible();
    });

    test('button should be full width', async ({ page }) => {
      await page.goto('/');

      const button = page.locator('.qb-button');
      const container = page.locator('.qb-container');

      const buttonBox = await button.boundingBox();
      const containerBox = await container.boundingBox();

      if (buttonBox && containerBox) {
        // Button should be nearly full width (accounting for padding)
        expect(buttonBox.width).toBeGreaterThan(containerBox.width * 0.85);
      }
    });
  });

  test.describe('Pixel 5 (393px)', () => {
    test.use({ ...devices['Pixel 5'] });

    test('should display correctly', async ({ page }) => {
      await page.goto('/');

      const container = page.locator('.qb-container');
      await expect(container).toBeVisible();

      const button = page.locator('.qb-button');
      await expect(button).toBeVisible();
    });

    test('all pricing info should be visible', async ({ page }) => {
      await page.goto('/');

      const prices = page.locator('.qb-price');
      await expect(prices).toHaveCount(3);

      for (const price of await prices.all()) {
        await expect(price).toBeVisible();
      }
    });
  });

  test.describe('Small Mobile (375px - iPhone SE)', () => {
    test.use({ viewport: { width: 375, height: 667 } });

    test('should not overflow horizontally', async ({ page }) => {
      await page.goto('/');

      // Check for horizontal scroll
      const hasHorizontalScroll = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });

      expect(hasHorizontalScroll).toBe(false);
    });

    test('text should not be truncated', async ({ page }) => {
      await page.goto('/');

      const title = page.locator('.qb-tier-title').first();
      const box = await title.boundingBox();

      if (box) {
        // Title should have reasonable width
        expect(box.width).toBeGreaterThan(50);
      }
    });
  });
});
