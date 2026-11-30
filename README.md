# Your Best Candle

A bilingual (Arabic / English) e-commerce storefront for a handmade candle and gift brand based in Tala, Menoufia, Egypt. Built with React, TypeScript and Tailwind CSS, with a WhatsApp-based checkout.

**Live demo:** https://your-best-candle.m010.workers.dev/

> The demo uses clearly marked **sample data** (products, prices, delivery fees, WhatsApp number). Real business data replaces it by editing the JSON/config files described in [docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md).

## Overview

Customers can browse the catalog, customize selected products, build a cart, and send a prefilled order message to the shop owner on WhatsApp. There is no backend and no online payment: the shop owner confirms each order directly with the customer, and the interface never claims an order is confirmed automatically.

The project was built as a freelance MVP for a small local business, with a focus on a polished mobile-first experience, first-class Arabic (RTL) support, and a codebase that is ready to move to a REST API later.

## Screenshots

| Home | Shop |
|---|---|
| ![Home page](docs/screenshots/home.png) ![](docs/screenshots/home2.png) | ![Shop page](docs/screenshots/shop.png)![](docs/screenshots/shop2.png) |

| Product details | Checkout |
|---|---|
| ![Product details](docs/screenshots/product.png) ![](docs/screenshots/product2.png) | ![Checkout](docs/screenshots/checkout.png) ![](docs/screenshots/checkout2.png)|

## Features

**Shopping**
- Product catalog with search, category filters and sorting (featured, newest, price). Filter state lives in the URL, so views can be refreshed and shared.
- Product details page with image gallery, color and scent selectors (only the options a product actually has), quantity selector, stock status and related products.
- Gift boxes page and a customization flow (choose a product, color, personalized name when supported, free-text instructions). Custom requests are clearly marked as subject to the shop owner's confirmation.

**Cart and checkout**
- Cart built on Context + a reducer, persisted in `localStorage`. The same product with different options is a separate cart line; identical options merge.
- Stored cart data is validated on load: corrupted storage is ignored, removed products are dropped, and prices are refreshed from the current catalog.
- Checkout form with React Hook Form and Zod: required fields, Egyptian mobile number validation (accepts `+20`, `0020` and Arabic-Indic digits), delivery area with per-area fee, live order summary and total.
- Generates a formatted Arabic order message and opens WhatsApp with it prefilled. The customer sends it manually.

**Internationalization**
- Arabic (default, RTL) and English (LTR) with a language switcher; the choice is remembered.
- All interface text comes from translation files; product content is stored as `{ en, ar }` pairs.
- Layout uses logical CSS properties (`ms-*`, `ps-*`, `start-*`), so RTL works without separate styles.

**Quality**
- Mobile-first responsive layout.
- Accessible forms and selectors (real radio inputs, visible keyboard focus, `aria-live` regions, labelled fields).
- Respects `prefers-reduced-motion`.
- Page titles and meta descriptions per page, semantic HTML, custom 404 page.

## Tech stack

| Area | Tools |
|---|---|
| Framework | React, TypeScript, Vite |
| Routing | React Router |
| Styling | Tailwind CSS v4 (design tokens defined in `@theme`) |
| Forms and validation | React Hook Form, Zod |
| i18n | i18next, react-i18next |
| Icons | Lucide React |
| State | React Context + `useReducer` |
| Hosting | Cloudflare (Workers static assets), deployed from GitHub |

## Project structure

```
src/
  components/     Shared layout and UI (Navbar, Footer, InfoPage, ...)
  config/         Business configuration (site.ts)
  data/           Local JSON: products, categories, FAQs, site content
  features/
    cart/         Cart context, reducer and pure helpers
    checkout/     Schema, validation, totals, WhatsApp message builder
    customize/    Product picker for the customization page
    home/         Home page sections
    products/     Product card, gallery, selectors, filtering logic
  hooks/          useLocalized, useFormatPrice, usePageTitle
  i18n/           i18next setup and ar/en translation files
  pages/          Route-level components
  services/       Data access layer (products, content)
  types/          Shared TypeScript interfaces
public/           Static assets (favicon, images)
docs/             Project documentation
```

## Getting started

Requires Node.js 22 or newer.

```bash
git clone https://github.com/maiaboelmagde/your-best-candle.git
cd your-best-candle
npm install
npm run dev
```

| Script | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Configuration

- **Business settings** (brand name, WhatsApp number, social links, delivery areas and fees, minimum order): `src/config/site.ts`
- **Content** (products, categories, FAQs, reviews): `src/data/*.json`
- **Texts and translations**: `src/i18n/locales/ar.json` and `en.json`

A step-by-step guide for updating all of the above is in [docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md).

## Engineering notes

- **Logic separate from UI.** Cart operations, filtering, phone validation, totals and the WhatsApp message are pure functions (`cartUtils.ts`, `filterProducts.ts`, `checkoutUtils.ts`, `whatsapp.ts`), which keeps them easy to test and reuse.
- **Data access behind a service layer.** Components never import JSON directly; everything goes through `src/services/`, so switching to a REST API later only touches those files.
- **URL as state.** Shop filters, sorting and the selected product on the customize page are stored in query parameters.
- **Derived state over effects.** For example, option selections that don't exist on the currently selected product fall back to its first option without any `useEffect` reset logic.
- **Validation messages are translation keys.** Zod returns keys, so error text switches language instantly when the user changes language.
- **Defensive persistence.** `localStorage` access is wrapped in `try/catch`, and loaded data is sanitized before it reaches the UI.
- **Honest content rules.** There are no fake reviews or invented product claims: the reviews section stays hidden until real reviews are added, and customization is presented as subject to confirmation.

## Deployment

The site is deployed on Cloudflare from the `main` branch.

- Build command: `npm run build`
- Output directory: `dist`
- Routing: single-page app fallback, so deep links such as `/shop` or `/products/:slug` work on refresh.

## Roadmap

- Unit tests for cart and checkout logic (Vitest)
- Real product photography and client data
- Custom domain
- Route-level code splitting
- Open Graph image and richer SEO metadata
- "Copy order message" button on the checkout confirmation screen
- Optional back end and admin panel for managing products

## Author

**[Mai Aboelmagd]**: junior full-stack developer (JavaScript), frontend focus.
[LinkedIn](https://www.linkedin.com/in/maiaboelmagd0/) · [GitHub](https://github.com/maiaboelmagde)
