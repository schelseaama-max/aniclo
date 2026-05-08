# THREAD — Premium Clothing Brand

A storefront for a clothing brand, built to send clients directly to purchase goods. Features a curated product catalog, individual product detail pages, and Stripe-powered checkout.

## Tech Stack

- **Framework:** TanStack Start (React 19 + TanStack Router v1)
- **Build:** Vite 7
- **Styling:** Tailwind CSS 4 + inline styles
- **Payments:** Stripe Checkout
- **Deployment:** Netlify

## Project Structure

```
src/
├── components/BuyButton.tsx   # Stripe checkout trigger button
├── data/products.ts           # Product catalog (edit here to add/change products)
├── lib/stripe.ts              # Server functions for Stripe checkout session
├── routes/
│   ├── __root.tsx             # Root layout: header, footer, global styles
│   ├── index.tsx              # Homepage: hero, product grid
│   ├── products/$productId.tsx # Product detail page
│   └── checkout/
│       ├── success.tsx        # Post-purchase confirmation
│       └── cancel.tsx         # Checkout cancelled
└── styles.css                 # Global styles + CSS custom properties
```

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts on `http://localhost:3000`.

## Environment Variables

| Variable | Purpose |
|----------|---------|
| `STRIPE_SECRET_KEY` | Required for checkout. Get from your Stripe dashboard. |
| `SITE_URL` | Your production URL. Used to build Stripe redirect URLs. |

## Adding Products

Edit `src/data/products.ts`. Each product requires:

```ts
{
  id: number          // Unique integer
  name: string
  image: string       // Path under /public or an absolute URL
  description: string // Long description shown on product detail page
  shortDescription: string // One-liner shown in the product grid
  price: number       // In dollars (e.g. 45 = $45)
  category: string    // e.g. 'Tops', 'Bottoms', 'Outerwear'
  sizes: string[]     // e.g. ['XS', 'S', 'M', 'L', 'XL']
  colors: string[]    // e.g. ['Black', 'White']
}
```

## Deployment

Deploy to Netlify by connecting this repository. The `netlify.toml` configures the build command and output directory automatically. Add `STRIPE_SECRET_KEY` and `SITE_URL` in Netlify environment variable settings.
