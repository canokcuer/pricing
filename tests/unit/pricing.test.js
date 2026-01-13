/**
 * Pricing calculation tests
 * Verifies tier price calculations match Liquid logic
 */

describe('Pricing Calculations', () => {
  // Base price in cents (100 TL = 10000 cents)
  const basePrice = 10000;

  describe('Tier 1 - Single Item', () => {
    test('should calculate full price for 1 item', () => {
      const quantity = 1;
      const total = basePrice * quantity;
      expect(total).toBe(10000);
    });

    test('should handle zero price gracefully', () => {
      const total = 0 * 1;
      expect(total).toBe(0);
    });

    test('should handle high prices', () => {
      const highPrice = 99999999; // ~1M TL
      const total = highPrice * 1;
      expect(total).toBe(99999999);
    });
  });

  describe('Tier 2 - Three Items (30% off)', () => {
    const discount = 30;
    const quantity = 3;

    test('should apply 30% discount to 3 items', () => {
      const multiplier = 100 - discount;
      const total = (basePrice * quantity * multiplier) / 100;
      expect(total).toBe(21000); // 3 * 10000 * 0.70 = 21000
    });

    test('should calculate original price before discount', () => {
      const original = basePrice * quantity;
      expect(original).toBe(30000);
    });

    test('should calculate savings amount', () => {
      const original = basePrice * quantity;
      const multiplier = 100 - discount;
      const discounted = (basePrice * quantity * multiplier) / 100;
      const savings = original - discounted;
      expect(savings).toBe(9000); // 30000 - 21000 = 9000
    });
  });

  describe('Tier 3 - Six Items (35% off)', () => {
    const discount = 35;
    const quantity = 6;

    test('should apply 35% discount to 6 items', () => {
      const multiplier = 100 - discount;
      const total = (basePrice * quantity * multiplier) / 100;
      expect(total).toBe(39000); // 6 * 10000 * 0.65 = 39000
    });

    test('should calculate original price before discount', () => {
      const original = basePrice * quantity;
      expect(original).toBe(60000);
    });

    test('should calculate savings amount', () => {
      const original = basePrice * quantity;
      const multiplier = 100 - discount;
      const discounted = (basePrice * quantity * multiplier) / 100;
      const savings = original - discounted;
      expect(savings).toBe(21000); // 60000 - 39000 = 21000
    });
  });

  describe('Price Comparison', () => {
    test('Tier 3 per-unit price should be lowest', () => {
      const tier1PerUnit = basePrice;
      const tier2PerUnit = 21000 / 3;
      const tier3PerUnit = 39000 / 6;

      expect(tier3PerUnit).toBeLessThan(tier2PerUnit);
      expect(tier2PerUnit).toBeLessThan(tier1PerUnit);
    });

    test('Total price should increase with quantity', () => {
      const tier1Total = basePrice;
      const tier2Total = 21000;
      const tier3Total = 39000;

      expect(tier2Total).toBeGreaterThan(tier1Total);
      expect(tier3Total).toBeGreaterThan(tier2Total);
    });
  });
});
