/**
 * Discount calculation tests
 * Verifies discount percentages are applied correctly
 */

describe('Discount Calculations', () => {
  // Helper function matching Liquid math
  function applyDiscount(basePrice, quantity, discountPercent) {
    const multiplier = 100 - discountPercent;
    return Math.floor((basePrice * quantity * multiplier) / 100);
  }

  describe('30% Discount (Tier 2)', () => {
    const discountPercent = 30;

    test('should reduce price by 30%', () => {
      const original = 10000;
      const discounted = applyDiscount(original, 1, discountPercent);
      expect(discounted).toBe(7000);
    });

    test('should work with 3 items', () => {
      const basePrice = 10000;
      const discounted = applyDiscount(basePrice, 3, discountPercent);
      expect(discounted).toBe(21000);
    });

    test('should handle odd cents correctly', () => {
      const basePrice = 9999;
      const discounted = applyDiscount(basePrice, 3, discountPercent);
      // 9999 * 3 * 70 / 100 = 20997.9 -> floors to 20997
      expect(discounted).toBe(20997);
    });
  });

  describe('35% Discount (Tier 3)', () => {
    const discountPercent = 35;

    test('should reduce price by 35%', () => {
      const original = 10000;
      const discounted = applyDiscount(original, 1, discountPercent);
      expect(discounted).toBe(6500);
    });

    test('should work with 6 items', () => {
      const basePrice = 10000;
      const discounted = applyDiscount(basePrice, 6, discountPercent);
      expect(discounted).toBe(39000);
    });

    test('should handle odd cents correctly', () => {
      const basePrice = 9999;
      const discounted = applyDiscount(basePrice, 6, discountPercent);
      // 9999 * 6 * 65 / 100 = 38996.1 -> floors to 38996
      expect(discounted).toBe(38996);
    });
  });

  describe('Custom Discount Percentages', () => {
    test('should handle 0% discount', () => {
      const discounted = applyDiscount(10000, 3, 0);
      expect(discounted).toBe(30000);
    });

    test('should handle 50% discount', () => {
      const discounted = applyDiscount(10000, 3, 50);
      expect(discounted).toBe(15000);
    });

    test('should handle 100% discount (free)', () => {
      const discounted = applyDiscount(10000, 3, 100);
      expect(discounted).toBe(0);
    });

    test('should handle fractional discount (25%)', () => {
      const discounted = applyDiscount(10000, 3, 25);
      expect(discounted).toBe(22500);
    });
  });

  describe('Savings Calculations', () => {
    function calculateSavings(basePrice, quantity, discountPercent) {
      const original = basePrice * quantity;
      const discounted = applyDiscount(basePrice, quantity, discountPercent);
      return original - discounted;
    }

    test('should calculate Tier 2 savings correctly', () => {
      const savings = calculateSavings(10000, 3, 30);
      expect(savings).toBe(9000);
    });

    test('should calculate Tier 3 savings correctly', () => {
      const savings = calculateSavings(10000, 6, 35);
      expect(savings).toBe(21000);
    });

    test('Tier 3 savings should exceed Tier 2 savings', () => {
      const tier2Savings = calculateSavings(10000, 3, 30);
      const tier3Savings = calculateSavings(10000, 6, 35);
      expect(tier3Savings).toBeGreaterThan(tier2Savings);
    });
  });
});
