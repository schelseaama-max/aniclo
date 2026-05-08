# AGENTS.md

Project overview and conventions for AI agents working on this codebase.

## What This Is

A clothing brand storefront built on TanStack Start, deployed on Netlify. Clients land here and purchase goods via Stripe Checkout. There is no cart — each product links directly to a Stripe Checkout session.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + inline styles |
| Payments | Stripe Checkout |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
src/
├── components/
│   └── BuyButton.tsx          # Stripe checkout trigger; accepts productId + optional large prop
├── data/
│   └── products.ts            # Static product catalog — edit here to add/change products
├── lib/
│   └── stripe.ts              # Server functions: getStripeEnabled, createCheckoutSession
├── routes/
│   ├── __root.tsx             # Root layout: sticky header, footer, global styles
│   ├── index.tsx              # Homepage: hero section, category filter, product grid, brand statement
│   ├── products/
│   │   └── $productId.tsx     # Product detail: image, sizes, colors, description, buy CTA
│   └── checkout/
│       ├── success.tsx        # Stripe redirect after successful payment
│       └── cancel.tsx         # Stripe redirect after cancelled payment
└── styles.css                 # Tailwind import + Google Fonts + .btn-primary/.btn-outline classes
```

## Architecture Notes

### Routing

File-based routing via TanStack Router. The `__root.tsx` shell renders a sticky header and footer around all pages.

### Product Data

All products live in `src/data/products.ts` as a typed static array — no database. Each product has `id`, `name`, `image`, `description`, `shortDescription`, `price`, `category`, `sizes`, and `colors`.

### Payments

Stripe Checkout, single-product only (no cart). Flow:
1. `BuyButton` calls `createCheckoutSession` server function with `productId`
2. Server creates Stripe session, returns URL
3. Client redirects to Stripe; Stripe redirects to `/checkout/success` or `/checkout/cancel`

`BuyButton` gracefully degrades when `STRIPE_SECRET_KEY` is absent — renders as disabled.

### Styling Approach

- Tailwind utilities for layout/spacing
- Inline `style` props for brand-specific design (colors, typography, hover effects)
- CSS custom properties in `styles.css`: `--color-brand: #0a0a0a`, `--color-accent: #c9a96e`
- `.btn-primary` and `.btn-outline` classes defined in `styles.css`
- `.font-display` class applies Playfair Display (loaded via Google Fonts in styles.css)

## Conventions

- **Product IDs are numbers** — path param `$productId` is cast with `+params.productId`
- **No cart, no user sessions** — stateless storefront
- **Server functions** use `createServerFn` from `@tanstack/react-start`, not API route files
- **TypeScript strict mode** — use `type` keyword for type-only imports

## Environment Variables

| Variable | Required | Purpose |
|----------|----------|---------|
| `STRIPE_SECRET_KEY` | For checkout | Stripe secret key from Stripe dashboard |
| `SITE_URL` | For checkout redirects | Production base URL (e.g. `https://yoursite.netlify.app`) |

## Adding Features

- **New page:** create a file in `src/routes/` — picked up automatically by TanStack Router
- **New product field:** extend `Product` interface in `src/data/products.ts`, update detail page
- **Persistent data (e.g. orders, wishlist):** use Netlify Database (`@netlify/database`) with Drizzle ORM
- **Auth:** use Netlify Identity — see `.agents/skills/tanstack-start-identity/SKILL.md`
