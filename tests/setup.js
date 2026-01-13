/**
 * Jest setup file
 * Configures testing environment and custom matchers
 */

require('@testing-library/jest-dom');

// Mock Shopify's Liquid money filter behavior
global.formatMoney = (cents, format = '{{amount}} TL') => {
  const amount = (cents / 100).toFixed(2).replace('.', ',');
  return format.replace('{{amount}}', amount);
};

// Mock fetch for AJAX cart tests
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({ items: [] }),
  })
);

// Reset mocks before each test
beforeEach(() => {
  jest.clearAllMocks();
});
