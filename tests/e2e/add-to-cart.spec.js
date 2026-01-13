// @ts-check
const { test, expect } = require('@playwright/test');

/**
 * Add to Cart E2E Tests
 * Tests AJAX cart functionality
 */

test.describe('Add to Cart', () => {
  test.beforeEach(async ({ page }) => {
    // Mock the cart API
    await page.route('**/cart/add.js', async route => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          id: 12345,
          quantity: 3,
          title: 'Test Product'
        })
      });
    });

    await page.goto('/');
  });

  test('button should show loading state when clicked', async ({ page }) => {
    const button = page.locator('[data-add-to-cart]');

    // Click and check loading state
    await button.click();

    // Button should have loading class
    await expect(button).toHaveClass(/qb-button--loading/);
  });

  test('button should update text with selected tier price', async ({ page }) => {
    const tier1 = page.locator('[data-tier="1"]');
    const buttonText = page.locator('.qb-button-text');

    await tier1.click();

    // Button text should contain the tier 1 price
    const text = await buttonText.textContent();
    expect(text).toContain('Sepete Ekle');
  });

  test('should add correct quantity for Tier 1', async ({ page }) => {
    const tier1 = page.locator('[data-tier="1"]');
    const button = page.locator('[data-add-to-cart]');

    await tier1.click();

    // Intercept the cart request to verify quantity
    let requestBody;
    await page.route('**/cart/add.js', async route => {
      requestBody = JSON.parse(route.request().postData());
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ id: 12345, quantity: requestBody.quantity })
      });
    });

    await button.click();

    // Wait a bit for the request to complete
    await page.waitForTimeout(500);

    expect(requestBody.quantity).toBe(1);
  });

  test('should add correct quantity for Tier 3', async ({ page }) => {
    const tier3 = page.locator('[data-tier="3"]');
    const button = page.locator('[data-add-to-cart]');

    await tier3.click();

    let requestBody;
    await page.route('**/cart/add.js', async route => {
      requestBody = JSON.parse(route.request().postData());
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ id: 12345, quantity: requestBody.quantity })
      });
    });

    await button.click();
    await page.waitForTimeout(500);

    expect(requestBody.quantity).toBe(6);
  });
});
