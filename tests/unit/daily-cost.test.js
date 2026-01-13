/**
 * Daily cost calculation tests
 * Verifies daily cost formula: total / (quantity * 30)
 */

describe('Daily Cost Calculations', () => {
  // Helper matching Liquid math (integer division)
  function calculateDailyCost(totalCents, quantity) {
    const days = quantity * 30;
    return Math.floor(totalCents / days);
  }

  describe('Tier 1 - 1 Month (30 days)', () => {
    const quantity = 1;
    const days = 30;

    test('should divide total by 30 days', () => {
      const total = 10000; // 100 TL
      const daily = calculateDailyCost(total, quantity);
      expect(daily).toBe(333); // 10000 / 30 = 333.33 -> 333
    });

    test('should handle exact division', () => {
      const total = 9000; // 90 TL
      const daily = calculateDailyCost(total, quantity);
      expect(daily).toBe(300); // 9000 / 30 = 300
    });

    test('should floor fractional results', () => {
      const total = 10001;
      const daily = calculateDailyCost(total, quantity);
      expect(daily).toBe(333); // 10001 / 30 = 333.36 -> 333
    });
  });

  describe('Tier 2 - 3 Months (90 days)', () => {
    const quantity = 3;
    const days = 90;

    test('should divide total by 90 days', () => {
      const total = 21000; // 210 TL after 30% discount
      const daily = calculateDailyCost(total, quantity);
      expect(daily).toBe(233); // 21000 / 90 = 233.33 -> 233
    });

    test('should be cheaper per day than Tier 1', () => {
      const tier1Daily = calculateDailyCost(10000, 1);
      const tier2Daily = calculateDailyCost(21000, 3);
      expect(tier2Daily).toBeLessThan(tier1Daily);
    });
  });

  describe('Tier 3 - 6 Months (180 days)', () => {
    const quantity = 6;
    const days = 180;

    test('should divide total by 180 days', () => {
      const total = 39000; // 390 TL after 35% discount
      const daily = calculateDailyCost(total, quantity);
      expect(daily).toBe(216); // 39000 / 180 = 216.66 -> 216
    });

    test('should be cheapest per day', () => {
      const tier1Daily = calculateDailyCost(10000, 1);
      const tier2Daily = calculateDailyCost(21000, 3);
      const tier3Daily = calculateDailyCost(39000, 6);

      expect(tier3Daily).toBeLessThan(tier2Daily);
      expect(tier3Daily).toBeLessThan(tier1Daily);
    });
  });

  describe('Edge Cases', () => {
    test('should handle zero price', () => {
      const daily = calculateDailyCost(0, 1);
      expect(daily).toBe(0);
    });

    test('should handle very low prices', () => {
      const daily = calculateDailyCost(29, 1); // Less than 1 cent per day
      expect(daily).toBe(0); // 29 / 30 = 0.96 -> 0
    });

    test('should handle very high prices', () => {
      const total = 99999900; // ~1M TL
      const daily = calculateDailyCost(total, 1);
      expect(daily).toBe(3333330);
    });
  });

  describe('Daily Cost Comparison Display', () => {
    test('all tiers should show meaningful daily costs', () => {
      const tier1Daily = calculateDailyCost(10000, 1);
      const tier2Daily = calculateDailyCost(21000, 3);
      const tier3Daily = calculateDailyCost(39000, 6);

      // All should be positive
      expect(tier1Daily).toBeGreaterThan(0);
      expect(tier2Daily).toBeGreaterThan(0);
      expect(tier3Daily).toBeGreaterThan(0);
    });

    test('daily cost decrease should be meaningful', () => {
      const tier1Daily = calculateDailyCost(10000, 1);
      const tier3Daily = calculateDailyCost(39000, 6);
      const percentSaved = ((tier1Daily - tier3Daily) / tier1Daily) * 100;

      // Should save at least 30% on daily cost
      expect(percentSaved).toBeGreaterThan(30);
    });
  });
});
