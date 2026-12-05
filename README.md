# PIYVO website

Source for https://piyvo.com, the website of PIYVO, a water purification manufacturer and distributor based in Alwar since 2015. PIYVO works across Alwar and nearby towns, Bharatpur, Mathura and Dausa, Delhi NCR and Haryana.

It is a static site served by GitHub Pages from `main`. `CNAME` sets the custom domain.

## Files

- `index.html`: the page structure and copy.
- `assets/site.css`: the design (colours, type, layout, animation).
- `assets/site.js`: products, prices, Water Finder, areas map, bag and WhatsApp ordering.
- `img/p-*.webp`: background-free photos of the Signature purifiers (`-s` versions are the small thumbnails).
- `fonts/`: self-hosted Instrument Serif and Inter (SIL Open Font License, see the LICENSE files).

## Common edits

- Prices and product details: the `P`, `COL` and `MOD` lists at the top of `assets/site.js`.
- Places where PIYVO works: the `PL` list (map and chips) and `AREA` (pincode check) in `assets/site.js`.
- After changing `site.css` or `site.js`, bump the `?v=` number where `index.html` loads them, so browsers fetch the new version.

Forms open WhatsApp with the message filled in, because GitHub Pages cannot receive form posts.

To publish, push to `main`. GitHub Pages deploys in about a minute.
