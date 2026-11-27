# Sala — objects for slow living

A concept furniture store built with Astro by [Jonel Lelis](https://jonel.dev). Sala is a fictional brand: nothing is for sale and no payment is taken.

- 12 products with colour variants and real photos (Unsplash, free licence), optimised to responsive WebP by `astro:assets`
- Shop page with room, material and sort filters, kept in the URL (`/shop?category=living`)
- Product pages with colour picker, quantity and details; photo morphs from card to page with view transitions
- Front-end cart in `localStorage`: drawer, free-delivery progress, quantity controls, synced across tabs
- Demo checkout with validation, delivery options and an order confirmation
- "Shop the look" room with hotspots

```bash
npm install
npm run dev
```

Products live in `src/data/products.ts`.
