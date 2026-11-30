# Daniel Styles — Kenya fashion storefront

A mobile-first Next.js 14 + TypeScript + Tailwind CSS storefront prototype with 24 sample products, search, category filters, size/colour/price/brand filters, product details, browser-persisted wishlist and bag, and a demo checkout.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Included routes

- `/` — home, category tiles, trending items, outlet and community-style editorial section
- `/shop` — product listing, search (`?q=`), category (`?category=`), sale (`?sale=true`) and functional filters
- `/product/[id]` — product gallery, colour/size selection, add to bag and wishlist
- `/bag` — quantity changes, remove, promo-code demo and totals
- `/checkout` — contact, delivery and payment-method selection

## Important prototype notes

- Product data is local in `data/products.ts`.
- Bag and wishlist are persisted in browser `localStorage`.
- Unsplash image URLs are used for sample product/editorial imagery.
- Checkout is a front-end demonstration only. It does not submit an order to a server, send M-Pesa STK Push, validate Till/Paybill payments, or dispatch deliveries. Add a secure backend and payment integration before accepting real orders.
- The visual direction is a clean monochrome fashion-retail aesthetic, not a pixel-for-pixel copy of ASOS branding or assets.
