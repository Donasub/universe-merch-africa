# Universe Merch Africa

The official storefront for licensed African university and high school merchandise — a full-stack
Next.js e-commerce app with school storefronts, a cart, Paystack checkout, order tracking and an
admin console.

## Features

**Storefront**
- 36 partner schools (universities + high schools), each with a storefront themed in its official colours
- Catalogue of 324 products with search, filters (school, type, category, size, price), sorting and pagination
- Product pages with colourway previews, size selection, stock levels and related items
- Persistent bag (saved in the browser) with a slide-out drawer and free-delivery progress
- Checkout with campus pickup, doorstep and express delivery, Nigerian phone validation and server-side
  pricing (client prices are never trusted)
- Paystack payments (card, transfer, USSD) with callback verification and a signed webhook —
  or a **demo mode** when no key is configured
- Order confirmation, status timeline and order tracking by order number + email
- Partner application, contact and newsletter forms (stored in the database)

**Admin console** (`/admin`)
- Revenue, orders to fulfil, partner leads and best sellers at a glance
- Orders list and detail with status updates (paid → packed → shipped / ready for pickup → delivered)
- Products: quick stock/visibility edits, full editor with live product preview, and new products
- Partner applications pipeline and contact inbox

## Tech

Next.js 16 (App Router, server actions) · React 19 · TypeScript · Tailwind CSS 4 · Drizzle ORM ·
SQLite via libSQL (local file in development, [Turso](https://turso.tech) in production) · Zod.

Product imagery is drawn as SVG in each school's colours (`components/product-art.tsx`), so every
school/colourway combination renders without photography. Swap in real photos whenever they're ready.

## Getting started

```bash
npm install
cp .env.example .env.local   # optional — sensible defaults are built in
npm run setup                # creates local.db, runs migrations, seeds schools + products
npm run dev                  # http://localhost:3000
```

Admin: http://localhost:3000/admin — in development the password is `admin` unless you set
`ADMIN_PASSWORD`.

Reset the catalogue and remove all orders: `npm run setup -- --reset`.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL, used for Paystack's callback URL |
| `DATABASE_URL` | `file:local.db` locally, or `libsql://…` for Turso |
| `DATABASE_AUTH_TOKEN` | Turso auth token |
| `PAYSTACK_SECRET_KEY` | Paystack secret key. Leave empty for demo checkout |
| `ADMIN_PASSWORD` | Password for `/admin` (**required in production**, admin is disabled without it) |
| `SESSION_SECRET` | Long random string used to sign admin sessions |

## Deploying (Vercel + Turso)

1. Create a Turso database and copy its URL and token.
2. Seed it once from your machine:
   `DATABASE_URL=libsql://… DATABASE_AUTH_TOKEN=… npm run setup`
3. Import this repo into Vercel and add the environment variables above.
4. In the Paystack dashboard set the webhook URL to `https://your-domain/api/paystack/webhook`.

## Project layout

```
app/(store)/      storefront pages (home, shop, schools, products, cart, checkout, orders, info pages)
app/admin/        admin console (login + protected panel)
app/api/          Paystack webhook
components/       UI components
lib/              data access, orders, Paystack, auth, static reference data
lib/db/           Drizzle schema + client
drizzle/          SQL migrations
scripts/seed.ts   migrations + catalogue seed
content/          privacy policy and terms (HTML)
legacy/           the previous static HTML site, kept for reference
```
