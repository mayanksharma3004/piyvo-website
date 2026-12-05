# PIYVO website

Source for https://piyvo.com, the website of PIYVO, a water purification manufacturer and distributor based in Alwar since 2015. PIYVO works across Alwar and nearby towns, Bharatpur, Mathura and Dausa, Delhi NCR and Haryana.

It is a static site served by GitHub Pages from `main`. `CNAME` sets the custom domain.

## Files

- `index.html`: the page structure and copy.
- `assets/site.css`: the design (colours, type, layout, animation).
- `assets/site.js`: products, prices, illustrations, Water Finder, search, area check, quote and service sheets, bag and WhatsApp ordering.
- `img/hero-glass*.webp`: the hero water-glass photo (Pexels 416528), in desktop, 1200 px and phone sizes.
- `img/caustics.webp`: the moving water-light texture used on the dark sections.
- `img/p-*.webp`: background-free photos of the Signature purifiers (`-s` versions are the small thumbnails).
- `fonts/`: self-hosted Instrument Serif and Inter (SIL Open Font License, see the LICENSE files).

## How the page works

- The hero asks "What brings you here?" with four tiles: a home purifier, a plant for a business, service, and an instant area check.
- Search opens from the search button, the floating bar, `Ctrl K` / `⌘K` or `/`. It finds products, services, AMC plans, towns, pincodes and answers to common questions.
- "Get a quote" and "Book a service" open short sheets where customers tap choices instead of typing. Every form sends a filled-in WhatsApp message.
- Commercial and industrial products are shown as drawings (the `ART` set in `assets/site.js`) until real photos are ready. To use a photo instead, give the product an `img` path in place of its `a` key.

## Common edits

- Prices and product details: the `P`, `COL` and `MOD` lists in `assets/site.js`. Each product's `k` holds extra search words.
- Business types and their suggested products: `USES` in `assets/site.js`.
- Service list and AMC plans: `SV` and `AMC` in `assets/site.js`.
- Places where PIYVO works: the `PL` list (map, chips and search), `ALIAS` (other spellings, such as Gurgaon) and `AREA` (pincode check) in `assets/site.js`.
- After changing `site.css` or `site.js`, bump the `?v=` number where `index.html` loads them (currently `?v=8`), so browsers fetch the new version.

Forms open WhatsApp with the message filled in, because GitHub Pages cannot receive form posts.

To publish, push to `main`. GitHub Pages deploys in about a minute.
