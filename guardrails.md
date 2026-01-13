# Guardrails - Rules Learned from Mistakes

## Testing
- Always run tests after changes (`npm test`)
- Never skip tests before committing
- Target 80% code coverage minimum

## Turkish Content
- Keep Turkish characters intact (ş, ğ, ü, ö, ç, ı, İ)
- All user-facing text must come from schema settings
- Never hardcode text in English or Turkish

## Mobile-First
- Test at 375px first (iPhone SE)
- Then test at 390px (iPhone 13)
- Then test at 412px (Pixel 5)
- Desktop breakpoint at 768px+

## Shopify Liquid
- All price calculations in cents to prevent layout shifts
- Use `| money` filter for all displayed prices
- Use `| default:` for all schema settings
- Test with product.price = 0 edge case

## JavaScript
- Always handle AJAX errors gracefully
- Show loading states during cart operations
- Don't block page scroll during interactions

## Git
- Commit after each working feature
- Clear commit messages describing what changed
- Never commit broken code
