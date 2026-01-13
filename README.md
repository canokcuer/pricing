# Cyrasoul Quantity Break Block

A Shopify Liquid block for the main-product section that replaces the standard "Add to Cart" with a 3-tier quantity selector offering volume discounts.

## Features

- **3 Quantity Tiers**: 1 month, 3 months (30% off), 6 months (35% off)
- **Fully Customizable**: All text editable via Shopify theme customizer
- **Turkish Defaults**: Pre-configured for Turkish market
- **Mobile-First**: Responsive design optimized for all devices
- **AJAX Cart**: Seamless add-to-cart without page reload
- **Daily Cost Display**: Shows cost per day for each tier
- **Block Integration**: Works inside main-product section (not standalone)

## File Structure

```
cs-pricing/
├── snippets/
│   └── quantity-break-block.liquid   # Main block code (add to theme)
├── sections/
│   └── quantity-break.liquid         # Standalone section version (alternative)
├── assets/
│   ├── quantity-break.css            # Styles (for standalone version)
│   └── quantity-break.js             # JavaScript (for standalone version)
├── tests/
│   ├── unit/                         # Jest unit tests
│   └── e2e/                          # Playwright E2E tests
├── ralph_task.md                     # Current task definition
├── guardrails.md                     # Development rules
├── progress.md                       # Progress tracking
└── ralph.sh                          # Iteration script
```

## Installation (Block inside main-product)

### Step 1: Add the Snippet File

1. Go to **Shopify Admin > Online Store > Themes > Edit code**
2. In the **Snippets** folder, click **"Add a new snippet"**
3. Name it: `quantity-break-block`
4. Copy the contents from `snippets/quantity-break-block.liquid` and paste

### Step 2: Modify main-product.liquid (Add Render Code)

Find this line in `sections/main-product.liquid`:

```liquid
{%- when 'liquid' -%}
```

Add this **BEFORE** that line:

```liquid
{%- when 'quantity_break' -%}
  {%- render 'quantity-break-block', product: product, block: block, section_id: section.id -%}
```

### Step 3: Modify main-product.liquid (Add Block Schema)

In the `{% schema %}` section, find:

```json
"t:sections.custom-liquid.settings.liquid.info"
```

After the closing `},` of that liquid block, add:

```json
    {
      "type": "quantity_break",
      "name": "Quantity Break",
      "limit": 1,
      "settings": [
        {
          "type": "header",
          "content": "Genel Ayarlar"
        },
        {
          "type": "text",
          "id": "heading",
          "label": "Baslik",
          "default": "Paketini Sec"
        },
        {
          "type": "text",
          "id": "shipping_message_tier1",
          "label": "Kargo Mesaji (1 Urun)",
          "default": "Kargo Bedava icin 2 kutu daha ekle"
        },
        {
          "type": "text",
          "id": "shipping_message_success",
          "label": "Kargo Mesaji (Basarili)",
          "default": "Kargo Bedava"
        },
        {
          "type": "text",
          "id": "daily_cost_prefix",
          "label": "Gunluk Maliyet Oneki",
          "default": "Gunde"
        },
        {
          "type": "text",
          "id": "save_badge_prefix",
          "label": "Tasarruf Etiketi",
          "default": "TASARRUF"
        },
        {
          "type": "text",
          "id": "add_to_cart_text",
          "label": "Sepete Ekle Butonu",
          "default": "Sepete Ekle"
        },
        {
          "type": "header",
          "content": "Tier 1 - 1 Aylik"
        },
        {
          "type": "text",
          "id": "t1_title",
          "label": "Baslik",
          "default": "1 Aylik Deneme"
        },
        {
          "type": "text",
          "id": "t1_subtitle",
          "label": "Alt Baslik",
          "default": "1 Kutu"
        },
        {
          "type": "text",
          "id": "t1_badge_text",
          "label": "Rozet Metni"
        },
        {
          "type": "header",
          "content": "Tier 2 - 3 Aylik"
        },
        {
          "type": "text",
          "id": "t2_title",
          "label": "Baslik",
          "default": "3 Aylik Protokol"
        },
        {
          "type": "text",
          "id": "t2_subtitle",
          "label": "Alt Baslik",
          "default": "3 Kutu"
        },
        {
          "type": "text",
          "id": "t2_badge_text",
          "label": "Rozet Metni",
          "default": "En Populer"
        },
        {
          "type": "number",
          "id": "t2_discount_percent",
          "label": "Indirim Yuzdesi",
          "default": 30
        },
        {
          "type": "header",
          "content": "Tier 3 - 6 Aylik"
        },
        {
          "type": "text",
          "id": "t3_title",
          "label": "Baslik",
          "default": "6 Aylik Donusum"
        },
        {
          "type": "text",
          "id": "t3_subtitle",
          "label": "Alt Baslik",
          "default": "6 Kutu"
        },
        {
          "type": "text",
          "id": "t3_badge_text",
          "label": "Rozet Metni",
          "default": "En Iyi Fiyat"
        },
        {
          "type": "number",
          "id": "t3_discount_percent",
          "label": "Indirim Yuzdesi",
          "default": 35
        },
        {
          "type": "header",
          "content": "Stil Ayarlari"
        },
        {
          "type": "color",
          "id": "selected_border_color",
          "label": "Secili Kenar Rengi",
          "default": "#000000"
        },
        {
          "type": "color",
          "id": "badge_background_color",
          "label": "Rozet Arka Plan Rengi",
          "default": "#10B981"
        },
        {
          "type": "color",
          "id": "button_color",
          "label": "Buton Rengi",
          "default": "#000000"
        }
      ]
    },
```

### Step 4: Add Block in Theme Customizer

1. Go to **Customize > Product page**
2. Click on the product info section
3. Click **"Add block"**
4. Select **"Quantity Break"**
5. Position it where you want (usually below variant picker, above/replacing buy buttons)
6. Configure the text settings as needed

## Configuration Options

### Global Settings

| Setting | Default | Description |
|---------|---------|-------------|
| Baslik | Paketini Sec | Main heading text |
| Kargo Mesaji (1 Urun) | Kargo Bedava icin 2 kutu daha ekle | Message when 1 item selected |
| Kargo Mesaji (Basarili) | Kargo Bedava | Message when 3+ items selected |
| Gunluk Maliyet Oneki | Gunde | Daily cost prefix text |
| Tasarruf Etiketi | TASARRUF | Savings badge text |
| Sepete Ekle Butonu | Sepete Ekle | Button text |

### Tier Settings

Each tier has:
- **Title**: Main tier name (e.g., "1 Aylik Deneme")
- **Subtitle**: Secondary text (e.g., "1 Kutu")
- **Badge Text**: Optional badge (e.g., "En Populer")
- **Discount %**: (Tiers 2 & 3 only) Percentage discount

### Style Settings

| Setting | Default | Description |
|---------|---------|-------------|
| Secili Kenar Rengi | #000000 | Border color for selected tier |
| Rozet Arka Plan Rengi | #10B981 | Badge background color |
| Buton Rengi | #000000 | Add to cart button color |

## Price Calculation Logic

Prices are calculated automatically based on the product's price:

| Tier | Formula | Example (100 TL product) |
|------|---------|--------------------------|
| Tier 1 | price x 1 | 100 TL |
| Tier 2 | price x 3 x 0.70 | 210 TL (30% off) |
| Tier 3 | price x 6 x 0.65 | 390 TL (35% off) |

Daily costs: `total_price / (quantity x 30 days)`

## Development

### Run Tests

```bash
# Install dependencies
npm install --cache /tmp/npm-cache

# Run unit tests (36 tests)
npm test

# Run with coverage
npm run test:coverage

# Run E2E tests (requires browser)
npm run test:e2e
```

### Ralph Methodology

This project uses Ralph for iterative AI-assisted development:

1. **ralph_task.md** - Define current task/focus
2. **guardrails.md** - Rules learned from mistakes
3. **progress.md** - Track completed items
4. **ralph.sh** - Run iteration script

```bash
# Run a Ralph iteration
./ralph.sh
```

### Key Files to Modify

| File | Purpose |
|------|---------|
| `snippets/quantity-break-block.liquid` | Main block code, styling, JS |
| `sections/quantity-break.liquid` | Standalone section (alternative) |
| `tests/unit/*.test.js` | Unit tests for pricing logic |

## Troubleshooting

### Block not appearing in customizer
- Make sure you added both the render code AND the schema block
- Check for JSON syntax errors in the schema (missing commas, brackets)
- Save the file and refresh the customizer

### Prices showing wrong
- Prices are in cents internally (100 = 1 TL)
- Check discount percentages in settings
- Verify product has a price set

### Add to cart not working
- Check browser console for errors
- Verify variant ID is correct
- Test on a published product (not draft)

### Styling issues
- CSS is inline in the snippet file
- Modify `.qb-*` classes in `quantity-break-block.liquid`
- Check for theme CSS conflicts

## GitHub Repository

https://github.com/canokcuer/pricing

## Browser Support

- Chrome (latest)
- Safari (latest)
- Firefox (latest)
- Edge (latest)
- Mobile Safari (iOS 14+)
- Chrome for Android

## License

MIT
