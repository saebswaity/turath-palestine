# AGENTS.md — Turath Palestine (تراث فلسطين)

Guidance for AI coding agents working on this project. Read this first.

## What this project is

A **static e-commerce storefront** for Palestinian heritage products
(tatreez embroidery, keffiyeh, olive wood, Nabulsi soap, ceramics, olive oil,
za'atar, heritage gift boxes). It is a **prototype/demo** store: there is no
real backend, no database, and no real payment processing.

- **Language/UI:** Arabic (RTL), `lang="ar" dir="rtl"`.
- **Stack:** vanilla HTML + CSS + JavaScript. **No framework, no build step,
  no bundler, no `package.json`, no npm dependencies.**
- All data (products, categories, exchange rates, delivery fee) is hard-coded
  in `script.js`.

## File map

| Path | Purpose |
|------|---------|
| `index.html` | Single-page site structure (header, hero, categories, products, about, checkout, footer, cart drawer, modal, toast). |
| `script.js` | All app logic: static data, rendering, cart, currency, search/filter, checkout validation, modal/toast, payment gateway placeholder. |
| `styles.css` | All styling (RTL, responsive, theming). |
| `assets/images/` | Product, category, hero, and brand images. |
| `CREDITS.md` | Image attribution + licenses. **Read before touching images.** |
| `serve.py` | Zero-dependency Python static server (stdlib only). |

## How to run

```bash
python serve.py            # http://localhost:8000
python serve.py 8080       # custom port
python serve.py 8080 0.0.0.0   # bind to all interfaces (LAN/server)
```

No install step. Python 3.6+ is the only requirement.

## Architecture notes (important)

- **Cart persistence:** `localStorage` key `turath_cart` — an array of
  `{ id, quantity }`. No server round-trip.
- **Currency:** `exchangeRates` and `currencySymbols` in `script.js` are
  **static demo values**. `formatPrice(priceUSD)` converts from a USD base.
- **Checkout:** `validateCheckoutForm()` does client-side validation only.
  `proceedToPayment()` is gated by `PAYMENT_GATEWAY_URL` (currently `"#"` =
  demo mode). To go live, set that constant to a real gateway URL — **never
  collect or store card data in this site.**
- **Order references** (`generateOrderReference`) are random client-side
  strings (`TP-YYYY-NNNN`), not authoritative.

## Conventions when editing

- **Do not introduce frameworks/build tools/npm packages.** Keep it vanilla
  and dependency-free. If a feature truly needs a backend, propose it first.
- **No comments** in code unless explicitly requested (matches existing style).
- Preserve **RTL/Arabic** copy and the `dir="rtl"` document direction.
- Keep functions in `script.js` grouped under their existing `/* ==== SECTION ====*/`
  banners; render logic is DOM-innerHTML based with template literals.
- Image additions/changes **must** be reflected in `CREDITS.md` with a valid
  license. Never assume an image is freely licensed.
- Don't break the demo-mode payment flow unless wiring a real gateway.

## Security reminders

- This is a client-only prototype. Never put secrets, API keys, or gateway
  credentials in `script.js` (it is public). Real payment must redirect to a
  PCI-compliant gateway.
- The checkout form does not and must not collect card numbers.

## Things that are intentionally out of scope (demo)

- Real product database / inventory.
- User accounts / authentication.
- Order persistence on a server.
- Live exchange rates.
- Real payment capture.

If asked to add any of the above, flag that it requires a backend and confirm
the intended approach before implementing.
