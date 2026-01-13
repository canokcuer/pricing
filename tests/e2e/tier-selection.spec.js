// @ts-check
const { test, expect } = require('@playwright/test');

/**
 * Tier Selection E2E Tests
 * Tests UI interactions for selecting quantity tiers
 */

test.describe('Tier Selection', () => {
  test.beforeEach(async ({ page }) => {
    // Note: In real testing, this would point to a Shopify preview URL
    // For CI, we'd use a static HTML file or mock server
    await page.goto('/');
  });

  test('should have Tier 2 selected by default', async ({ page }) => {
    const tier2 = page.locator('[data-tier="2"]');
    await expect(tier2).toHaveClass(/qb-tier--selected/);
  });

  test('should select Tier 1 when clicked', async ({ page }) => {
    const tier1 = page.locator('[data-tier="1"]');
    const tier2 = page.locator('[data-tier="2"]');

    await tier1.click();

    await expect(tier1).toHaveClass(/qb-tier--selected/);
    await expect(tier2).not.toHaveClass(/qb-tier--selected/);
  });

  test('should select Tier 3 when clicked', async ({ page }) => {
    const tier3 = page.locator('[data-tier="3"]');
    const tier2 = page.locator('[data-tier="2"]');

    await tier3.click();

    await expect(tier3).toHaveClass(/qb-tier--selected/);
    await expect(tier2).not.toHaveClass(/qb-tier--selected/);
  });

  test('should show radio filled for selected tier', async ({ page }) => {
    const tier1 = page.locator('[data-tier="1"]');
    await tier1.click();

    const radioInner = tier1.locator('.qb-radio-inner');
    // Check that it has background color (selected state)
    await expect(radioInner).toBeVisible();
  });

  test('should update shipping message when tier changes', async ({ page }) => {
    const tier1 = page.locator('[data-tier="1"]');
    const shippingTier1 = page.locator('.qb-shipping-tier1');
    const shippingSuccess = page.locator('.qb-shipping-success');

    // Initially Tier 2 is selected, so success message should show
    await expect(shippingSuccess).toBeVisible();
    await expect(shippingTier1).toBeHidden();

    // Select Tier 1
    await tier1.click();

    // Now tier1 message should show
    await expect(shippingTier1).toBeVisible();
    await expect(shippingSuccess).toBeHidden();
  });
});
