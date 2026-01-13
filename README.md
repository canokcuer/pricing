# Cyrasoul Quantity Break Block

A Shopify Liquid section that replaces the standard "Add to Cart" button with a 3-tier quantity selector offering volume discounts.

## Features

- **3 Quantity Tiers**: 1 month, 3 months (30% off), 6 months (35% off)
- **Fully Customizable**: All text editable via Shopify theme customizer
- **Turkish Defaults**: Pre-configured for Turkish market
- **Mobile-First**: Responsive design optimized for all devices
- **AJAX Cart**: Seamless add-to-cart without page reload
- **Daily Cost Display**: Shows cost per day for each tier

## Installation

### Step 1: Copy Files to Your Theme

Copy these files to your Shopify theme:

```
assets/
  └── quantity-break.css
  └── quantity-break.js

sections/
  └── quantity-break.liquid
```

### Step 2: Add to Product Template

1. Go to **Online Store > Themes > Customize**
2. Navigate to a **Product page**
3. Click **Add section** and select **Quantity Break**
4. Position it where you want (usually replacing the default Add to Cart)
5. Configure the text settings as needed

### Step 3: Hide Default Add to Cart (Optional)

To hide the default add-to-cart button, add this CSS to your theme:

```css
.product-form__buttons {
  display: none;
}
```

## Configuration

All settings are editable in the theme customizer:

### Global Settings

| Setting | Default | Description |
|---------|---------|-------------|
| Baslik | Paketini Sec | Main heading text |
| Kargo Mesaji (1 Urun) | Kargo Bedava icin 2 kutu daha ekle | Shipping message for 1 item |
| Kargo Mesaji (Basarili) | Kargo Bedava | Success shipping message |
| Gunluk Maliyet Oneki | Gunde | Daily cost prefix |
| Tasarruf Etiketi | TASARRUF | Savings badge text |
| Sepete Ekle Butonu | Sepete Ekle | Button text |

### Tier Settings

Each tier (1, 2, 3) has:
- **Title**: Main tier name
- **Subtitle**: Secondary description
- **Badge Text**: Optional badge (e.g., "En Populer")
- **Discount %**: (Tiers 2 & 3 only) Discount percentage

### Styling

| Setting | Default | Description |
|---------|---------|-------------|
| Selected Border Color | #000000 | Border color for selected tier |
| Badge Background | #10B981 | Badge background color |
| Button Color | #000000 | Add to cart button color |

## Price Calculation

Prices are calculated automatically based on the product's price:

- **Tier 1**: Full price x 1
- **Tier 2**: Full price x 3 x 0.70 (30% discount)
- **Tier 3**: Full price x 6 x 0.65 (35% discount)

Daily costs are calculated as: `total_price / (quantity x 30 days)`

## Development

### Run Tests

```bash
# Install dependencies
npm install

# Run unit tests
npm test

# Run E2E tests (requires browser)
npm run test:e2e

# Run with coverage
npm run test:coverage
```

### Project Structure

```
cs-pricing/
├── assets/
│   ├── quantity-break.css    # Styles
│   └── quantity-break.js     # JavaScript
├── sections/
│   └── quantity-break.liquid # Main Liquid block
├── tests/
│   ├── unit/                 # Jest unit tests
│   └── e2e/                  # Playwright E2E tests
├── ralph_task.md             # Current task
├── guardrails.md             # Development rules
└── progress.md               # Progress tracking
```

### Ralph Methodology

This project uses Ralph for iterative development:

1. Define task in `ralph_task.md`
2. Run `./ralph.sh` to execute iteration
3. Update `guardrails.md` with learnings
4. Track progress in `progress.md`

## Browser Support

- Chrome (latest)
- Safari (latest)
- Firefox (latest)
- Edge (latest)
- Mobile Safari (iOS 14+)
- Chrome for Android

## License

MIT
