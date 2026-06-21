# تراث فلسطين | Turath Palestine

متجر إلكتروني ثابت (Static Storefront) للمنتجات الفلسطينية التراثية الأصيلة —
تطريز، كوفية، خشب الزيتون، الصابون النابلسي، الفخار، زيت الزيتون، الزعتر،
وصناديق الهدايا التراثية.

A lightweight, dependency-free static storefront for authentic Palestinian
heritage products. Pure **vanilla HTML + CSS + JavaScript** — no framework,
no build step, no bundler, no `package.json`.

---

## ✨ Features (المزايا)

- 🛒 **Cart** with `localStorage` persistence (no server round-trip).
- 💱 **Multi-currency** display (USD `$`, ILS `₪`, JOD `د.أ`) with demo
  exchange rates from a USD base.
- 🔎 **Search + category filtering** for 12 hard-coded heritage products.
- 📝 **Checkout form** with client-side validation (name, phone, email, city,
  address). **No card data is ever collected.**
- 🔒 **Demo payment modal** — payment is gated by a `PAYMENT_GATEWAY_URL`
  placeholder (`"#"`) so nothing is charged. Swap in a real PCI-compliant
  gateway URL to go live.
- 📱 Fully **responsive** and **RTL/Arabic** (`lang="ar" dir="rtl"`).
- 🖼️ Heritage product & category imagery with full attribution in `CREDITS.md`.

---

## 🚀 Quick start (التشغيل السريع)

This site is **static** — you only need a way to serve the files over HTTP.
The included `serve.py` is a **zero-dependency Python server** (standard
library only), ideal for a shared server that hosts many projects.

### Option A — Python (recommended, zero dependencies)

Python 3.6+ is the only requirement. No install step, no virtualenv, no packages.

```bash
python serve.py                 # http://localhost:8000
python serve.py 8080            # custom port
python serve.py 8080 0.0.0.0    # bind to all interfaces (LAN / production server)
```

> 💡 If `python` is not found, try `python3` or `py serve.py`.

### Option B — Any other static server

Point any static file server at the project root. Examples:

```bash
# Node (if installed) - no project install needed
npx serve .

# Python's built-in one-liner (without the convenience wrapper)
python -m http.server 8000
```

### Option C — Open directly (quick preview only)

Just open `index.html` in a browser. Note: some browsers restrict
`localStorage` on the `file://` protocol, so the cart may not persist —
prefer Option A/B for a faithful preview.

---

## 📁 Project structure

```
palistine turath/
├── index.html        # Single-page site structure
├── script.js         # All app logic + static data (products, cart, currency, checkout)
├── styles.css        # All styling (RTL, responsive, theming)
├── serve.py          # Zero-dependency Python static server
├── CREDITS.md        # Image attribution + licenses (read before touching images)
├── AGENTS.md         # Guidance for AI coding agents
└── assets/
    └── images/       # Product, category, hero, and brand images
```

---

## 🧩 Customization (التخصيص)

| What | Where |
|------|-------|
| Products (name, price, image, badge) | `products` array in `script.js` |
| Categories | `categories` array in `script.js` |
| Currencies / exchange rates | `exchangeRates`, `currencySymbols` in `script.js` |
| Delivery fee | `DELIVERY_FEE_USD` constant in `script.js` |
| Go live with real payments | set `PAYMENT_GATEWAY_URL` in `proceedToPayment()` (script.js) to a real gateway URL |
| Colors / layout | `styles.css` |
| Arabic copy | `index.html` |

Prices are stored in **USD** and converted at display time via `formatPrice()`.

---

## ⚙️ Deploying to a multi-project server

Because the site is fully static, it runs anywhere. On a shared server hosting
many projects, the lightest approach is the included `serve.py`:

1. Copy the project folder to the server, e.g. `/var/www/turath`.
2. Run it on a dedicated port: `python3 /var/www/turath/serve.py 8001 0.0.0.0`
3. (Optional) Put a reverse proxy (Nginx/Caddy) in front to route a domain or
   subpath to that port.

No `npm install`, no build, no `node_modules` — minimal disk and memory
footprint, and it won't interfere with other projects on the box.

Alternatively, serve the folder directly with Nginx/Apache as plain static
files (no Python process needed at all).

---

## 🔒 Security notes

- This is a **client-only prototype**. Never put secrets, API keys, or gateway
  credentials in `script.js` — it is public.
- The checkout form **does not** collect card numbers. Real payment must
  redirect to a PCI-compliant gateway.
- Demo exchange rates are static and illustrative only.

---

## 🖼️ Image licensing

All images are documented in **[`CREDITS.md`](CREDITS.md)** with author and
license. Some owner-supplied images still need their source/license confirmed
before commercial use. Read it before adding or changing any image.

---

## 📜 License

Code released as-is for this project. Third-party images retain their original
licenses (see `CREDITS.md`).

---

جميع الحقوق محفوظة © تراث فلسطين
