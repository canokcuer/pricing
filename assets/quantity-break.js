/**
 * Cyrasoul Quantity Break Block
 * Handles tier selection and AJAX add-to-cart
 */

(function() {
  'use strict';

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    const containers = document.querySelectorAll('.qb-container');
    containers.forEach(setupContainer);
  }

  function setupContainer(container) {
    const tiers = container.querySelectorAll('.qb-tier');
    const button = container.querySelector('[data-add-to-cart]');
    const buttonText = container.querySelector('.qb-button-text');
    const shippingTier1 = container.querySelector('.qb-shipping-tier1');
    const shippingSuccess = container.querySelector('.qb-shipping-success');
    const variantId = container.dataset.variantId;
    const btnBaseText = container.dataset.btnText || 'Sepete Ekle';

    // Tier selection handler
    tiers.forEach(tier => {
      tier.addEventListener('click', () => selectTier(tier));
    });

    function selectTier(selectedTier) {
      // Update selection state
      tiers.forEach(tier => tier.classList.remove('qb-tier--selected'));
      selectedTier.classList.add('qb-tier--selected');

      // Get tier data
      const quantity = parseInt(selectedTier.dataset.quantity, 10);
      const total = parseInt(selectedTier.dataset.total, 10);

      // Update button text with formatted price
      const formattedPrice = formatMoney(total);
      buttonText.textContent = `${btnBaseText} - ${formattedPrice}`;

      // Update shipping message
      if (quantity === 1) {
        shippingTier1.style.display = 'inline';
        shippingSuccess.style.display = 'none';
      } else {
        shippingTier1.style.display = 'none';
        shippingSuccess.style.display = 'inline';
      }
    }

    // Add to cart handler
    button.addEventListener('click', async () => {
      const selectedTier = container.querySelector('.qb-tier--selected');
      if (!selectedTier) return;

      const quantity = parseInt(selectedTier.dataset.quantity, 10);

      // Show loading state
      button.classList.add('qb-button--loading');
      button.disabled = true;

      try {
        const response = await fetch('/cart/add.js', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            id: variantId,
            quantity: quantity
          })
        });

        if (!response.ok) {
          throw new Error('Failed to add to cart');
        }

        // Success - refresh cart or show notification
        const data = await response.json();

        // Trigger cart update event (for themes that listen)
        document.dispatchEvent(new CustomEvent('cart:updated', {
          detail: { item: data }
        }));

        // Optional: Open cart drawer if available
        if (typeof window.openCartDrawer === 'function') {
          window.openCartDrawer();
        } else {
          // Fallback: Redirect to cart
          window.location.href = '/cart';
        }

      } catch (error) {
        console.error('Add to cart error:', error);
        // Show error message (could be enhanced with a toast notification)
        alert('Could not add to cart. Please try again.');
      } finally {
        // Reset loading state
        button.classList.remove('qb-button--loading');
        button.disabled = false;
      }
    });
  }

  /**
   * Format price in cents to display format
   * This mimics Shopify's money filter behavior
   */
  function formatMoney(cents) {
    // Check if Shopify's format function is available
    if (typeof Shopify !== 'undefined' && Shopify.formatMoney) {
      return Shopify.formatMoney(cents);
    }

    // Fallback formatting (Turkish Lira style)
    const amount = (cents / 100).toFixed(2);
    const parts = amount.split('.');
    const whole = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    const decimal = parts[1];

    // Return with TL suffix (adjust as needed for store currency)
    return `${whole},${decimal} TL`;
  }

  // Export for testing
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatMoney };
  }

})();
