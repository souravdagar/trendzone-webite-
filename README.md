# Trend Zone Collection – Website

A fast, mobile-friendly shoe store website for **Trend Zone Collection, Meerut**: two stores (Kharkhauda and Shastri Nagar), with orders placed on WhatsApp.

It's a plain static site: HTML, CSS and JavaScript only. There's no build step, no server and no database, so it runs on GitHub Pages for free.

> ⚠️ **Demo data:** prices, stock, offers, store timings and reviews are sample data, and the product images are illustrations. Replace them before going live (see below).

## Pages

| Page | What it does |
|---|---|
| `index.html` | Home: hero, categories, bestsellers, offers, new arrivals, recently viewed, stores |
| `shop.html` | All products, with filters for category, store stock and price, plus sorting and search. Filters are kept in the URL so links can be shared, e.g. `shop.html?cat=men&store=sn` |
| `product.html?id=…` | Product page: gallery, colours, sizes, live stock at each store, reserve-to-try on WhatsApp, delivery pincode check, details, size guide, reviews, suggestions |
| `cart.html` | Cart and checkout: name, mobile number, store pickup or home delivery. The finished order opens in WhatsApp |
| `wishlist.html` | Saved products, which can be shared on WhatsApp |
| `404.html` | Page-not-found page for GitHub Pages |

The cart, wishlist, recently viewed items and the customer's own reviews are saved in the browser (`localStorage`). They stay there between visits on the same device.

## Folder structure

```
├── index.html  shop.html  product.html  cart.html  wishlist.html  404.html
├── assets/
│   ├── css/style.css     ← all styles
│   ├── js/data.js        ← ✏️ products, prices, colours, stores, WhatsApp number
│   ├── js/shoes.js       ← product illustrations (used when there is no photo)
│   ├── js/common.js      ← header, footer, cart, wishlist, product cards
│   └── img/              ← put real product photos here
└── .nojekyll
```

## Run it locally

Open `index.html` in a browser, or start a local server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Put it on GitHub Pages

```bash
git init
git add .
git commit -m "Trend Zone Collection website"
git branch -M main
git remote add origin https://github.com/<your-username>/trendzone-website.git
git push -u origin main
```

Then on GitHub, go to **Settings → Pages → Build and deployment**. Set Source to **Deploy from a branch**, choose branch `main` and folder `/ (root)`, and click **Save**.

After about a minute the site will be live at `https://<your-username>.github.io/trendzone-website/`.

## Editing the store (all in `assets/js/data.js`)

- **WhatsApp number, phone, Instagram:** edit the `SITE` object.
- **Remove the demo banner:** set `demo: false` in `SITE`.
- **Store address and timings:** edit `STORES`.
- **Add a product:** copy one block in `PRODUCTS` and give it a new unique `id`. The product page is created automatically at `product.html?id=<id>`.
- **Use real photos:** put the photo in `assets/img/` and add `img:'assets/img/black-runner.jpg'` to that colour:
  ```js
  {name:'Black / White', img:'assets/img/black-runner.jpg', o:{...}}
  ```
  Photos taken from the side on a plain white background look best.
- **Real stock:** replace the `stockOf()` function with real numbers, for example a lookup table of `{productId: {colour: {size: {kh: 3, sn: 0}}}}`.
- **Reviews:** replace `SAMPLE_REVIEWS` with real customer reviews.
