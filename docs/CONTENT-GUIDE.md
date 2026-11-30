# Content guide

How to update the store's business information, products and texts. No backend is involved: everything lives in the repository, and pushing to the `main` branch redeploys the site.

## 1. Business settings: `src/config/site.ts`

| Field | What it controls |
|---|---|
| `brandName`, `tagline`, `location` | Names and texts shown in the header, footer and home page |
| `whatsappNumber` | Where order messages are sent. International format, digits only, no `+` or spaces (example: `2010XXXXXXXX`) |
| `instagramUrl`, `facebookUrl` | Footer and contact page links |
| `minimumOrder` | Minimum cart subtotal (in EGP) to allow checkout. `0` means no minimum |
| `deliveryAreas` | Areas customers can choose at checkout, each with `id`, `name` (`en` / `ar`) and `fee` (EGP, `0` = free) |

The delivery fees table on the Shipping page is generated from `deliveryAreas`, so there is only one place to edit.

**Before launch:** replace every placeholder in this file with the real values.

## 2. Products: `src/data/products.json`

Each product is one object in the array:

```json
{
  "id": "p7",
  "slug": "rose-flower-candle",
  "name": { "en": "Rose Flower Candle", "ar": "شمعة الورد" },
  "description": { "en": "…", "ar": "…" },
  "category": "flower",
  "price": 100,
  "images": ["/images/products/rose-1.jpg", "/images/products/rose-2.jpg"],
  "colors": [
    { "id": "pink", "name": { "en": "Pink", "ar": "وردي" }, "hex": "#FFB6C5" }
  ],
  "scents": [
    { "id": "vanilla", "name": { "en": "Vanilla", "ar": "فانيليا" } }
  ],
  "dimensions": "8 x 8 cm",
  "weight": "120 g",
  "inStock": true,
  "featured": false,
  "isNew": true,
  "customizable": false,
  "supportsName": false,
  "createdAt": "2026-11-29"
}
```

| Field | Notes |
|---|---|
| `id` | Unique. Used in the cart, so avoid changing it after launch |
| `slug` | Unique, lowercase, letters/numbers/dashes. It becomes the URL: `/products/<slug>` |
| `category` | One of: `flower`, `decorative`, `jar`, `bubble`, `customized`, `gift-box` |
| `price` | Number in EGP, no currency symbol |
| `images` | Paths under `public/`, e.g. `/images/products/rose-1.jpg`. The first image is the main one |
| `colors`, `scents` | Leave as `[]` if the product has none; the selector is then hidden automatically |
| `inStock` | `false` shows a "Sold out" badge and disables Add to cart |
| `featured` | `true` shows the product in **Best sellers** and sorts it first in the shop |
| `isNew` | `true` shows a "New" badge and lists it in **New arrivals** |
| `customizable` | `true` makes it available on the Customize page |
| `supportsName` | `true` adds the "name to add" field on the Customize page |
| `createdAt` | `YYYY-MM-DD`, used for the "Newest" sorting |

Product names and descriptions need both `en` and `ar`.

**Existing carts:** prices in a returning customer's cart are refreshed from this file, and products that no longer exist are removed from it.

### Adding images

1. Put the files in `public/images/products/`.
2. Reference them as `/images/products/<file>` in `images`.
3. Use compressed images (ideally under ~200 KB each), square or close to square, with consistent lighting and background.

## 3. Categories: `src/data/categories.json`

Each category has an `id`, `slug`, `name` (`en` / `ar`) and `image` (shown on the home page grid). The `id` must match the `category` values used in `products.json`.

## 4. FAQ: `src/data/faqs.json`

Add or edit entries with `id`, `question` and `answer`, each as `{ "en": "…", "ar": "…" }`.

## 5. Reviews and Instagram: `src/data/site-content.json`

```json
{
  "reviews": [
    { "id": "r1", "name": "Customer name", "text": { "en": "…", "ar": "…" } }
  ],
  "instagramImages": ["/images/instagram/1.jpg"]
}
```

- Only add **real** reviews, with the customer's permission. When `reviews` is empty the section is hidden.
- When `instagramImages` is empty only the "Visit our page" button is shown.

## 6. Texts and translations: `src/i18n/locales/`

- `ar.json` and `en.json` must always contain the same keys.
- Page content for About, Candle care, Shipping, Returns, Contact and FAQ is under the `info` key. These pages should be reviewed and approved by the shop owner (delivery times, return policy, care instructions) before launch.
- Interface text for the shop, cart and checkout is under `shop`, `cart`, `checkout`, etc.

## 7. The WhatsApp order message: `src/features/checkout/whatsapp.ts`

The message is always written in Arabic, because the shop owner reads it, regardless of the customer's language. To change its wording or layout, edit `buildOrderMessage`.

## 8. Publishing changes

1. Edit the files and test locally with `npm run dev`.
2. Run `npm run build` to make sure the project still builds.
3. Commit and push to `main`. The hosting platform rebuilds and publishes automatically.

## 9. Pre-launch checklist

- [ ] Real WhatsApp number, Instagram and Facebook links in `site.ts`
- [ ] Real delivery areas and fees
- [ ] Real products with photos, prices, colors and scents
- [ ] Category images
- [ ] Shipping, Returns, About and Candle care texts approved by the shop owner
- [ ] Real reviews (optional)
- [ ] A test order sent end to end on a phone
- [ ] Custom domain registered under the shop owner's name
