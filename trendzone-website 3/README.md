# Trend Zone Collection – Website

A fast, mobile-friendly shoe store website for **Trend Zone Collection, Meerut**: two stores (Kharkhauda and Shastri Nagar), with orders placed on WhatsApp.

It's a plain static site: HTML, CSS and JavaScript only. There's no build step, no server and no database, so it runs on GitHub Pages for free.

> ✅ **Before sharing with customers:** confirm prices, delivery charges and store timings with the shop in `assets/js/data.js`, and add real product photos when you have them.

## Pages

| Page | What it does |
|---|---|
| `index.html` | Home: hero, categories, bestsellers, offers, new arrivals, recently viewed, stores |
| `shop.html` | All products, with filters for category, store stock and price, plus sorting and search. Filters are kept in the URL so links can be shared, e.g. `shop.html?cat=men&store=sn` |
| `product.html?id=…` | Product page: gallery, colours, sizes, live stock at each store, reserve-to-try on WhatsApp, delivery pincode check, details, size guide, reviews, suggestions |
| `cart.html` | Cart and checkout: name, mobile number, store pickup or home delivery. The finished order opens in WhatsApp |
| `wishlist.html` | Saved products, which can be shared on WhatsApp |
| `about.html` | The shop's story, journey, values, team and both stores |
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
- **Top announcement strip:** edit `announce` in `SITE`. Set it to `''` to hide it.
- **Store address and timings:** edit `STORES`.
- **Add a product:** copy one block in `PRODUCTS` and give it a new unique `id`. The product page is created automatically at `product.html?id=<id>`.
- **Use real photos:** put the photo in `assets/img/` and add `img:'assets/img/black-runner.jpg'` to that colour:
  ```js
  {name:'Black / White', img:'assets/img/black-runner.jpg', o:{...}}
  ```
  Photos taken from the side on a plain white background look best.
- **Real stock:** fill in `STOCK`. Until you do, every size shows as "reserve to try". Once it's filled in, the site shows sizes in stock at each store, "only 2 left" warnings, and crossed-out sold-out sizes.
- **Reviews:** customers send reviews to the shop on WhatsApp from the product page. Add the real ones to `REVIEWS`, and star ratings then appear automatically.
- **Reels on the home page:** edit `REELS`. To add a new reel, copy the code from its Instagram link (`instagram.com/reel/THIS-PART/`) and add a line at the top of the list. Instagram only lets embedded reels play when tapped. For reels that autoplay as soon as a visitor scrolls to them, save the video as an .mp4 in `assets/video/` and add `video:'assets/video/name.mp4'` to that reel. It plays muted, and there's a sound button. Use your own footage only, not reels with licensed music.
- **Showing new reels automatically:** a static site can't read Instagram by itself. Either add new reel codes by hand (about 10 seconds per reel), or use a free Instagram feed widget such as Behold or LightWidget and paste its embed code into the reels section.
- **About us:** edit `ABOUT` (story, milestones, team). Put team photos in `assets/img/team-1.jpg` and `team-2.jpg`, and set `draft:false` once the story is real.
- **Instagram card:** edit `INSTA` (follower count, bio, highlights). The numbers aren't live, so update them now and then.
- **Delivery charges and days:** edit `DELIVERY`. Pincodes starting with `250` get local Meerut delivery (₹49, free above ₹999, 1–2 days). Every other pincode gets all-India courier (₹99, 4–7 days).
- **Search words:** edit `SYNONYMS` to teach the search new words customers use, for example `chappal` or `gents`. `STOPWORDS` lists words the search ignores, such as "shoes".

## Customer features

The site includes:
- **Dark mode:** a 🌙 button that remembers the customer's choice.
- **Quick view:** colour, size and add to cart without leaving the page.
- **Colour dots on cards** that change the picture.
- **"Your size" memory:** the customer's size is remembered and pre-selected.
- **360° spin, zoom and swipe** in the product gallery.
- **Fly-to-cart animation** and a "Complete your look" sheet after adding to cart.
- **Heart burst** when a shoe is saved to the wishlist.
- **Free-delivery progress bar** in the cart, and **confetti** after an order.
- **Open now / Closed badges** for each store, using India time.
- **Help bubble** that appears after 20 seconds and links to WhatsApp.
- **"Welcome back, name"** for returning customers.
- **Fade-in sections** as the page scrolls.
- **Festive themes** that switch on by date: Christmas, New Year, Holi and Diwali. Check the dates in `FESTIVALS` each year. Preview any theme by adding `?festival=diwali` to the end of a page link.

## Security

- **Content-Security-Policy** on every page: scripts load only from this site, and only Instagram is allowed to show inside frames.
- **No inline scripts and no `eval`.** Everything from the URL or saved in the browser is escaped before it's shown, and was tested against script-injection attacks.
- **Safe external links:** they open with `noopener`, and the Instagram embeds run in a sandbox.
- **No passwords, API keys or payment data.** Orders go to WhatsApp. The customer's name, phone number and address are saved only in their own browser, and the cart has a "Forget my details" button.
- **Limitation:** GitHub Pages can't set security headers, so protection against the site being framed by another site (`frame-ancestors`) isn't possible there. If you move to Netlify or Cloudflare Pages later, add the headers there.
