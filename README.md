# PIYVO website

Source for https://piyvo.com, the website of PIYVO, a water purification manufacturer and distributor based in Alwar since 2015. PIYVO installs and services across Alwar and nearby towns (including Thanagazi, Akbarpur and outer Jaipur on the Alwar side), Bharatpur, Mathura and Dausa, Delhi NCR and Haryana, and delivers products anywhere in India.

It is a static site served by GitHub Pages from `main`. `CNAME` sets the custom domain.

## Files

- `index.html`: the page structure and copy.
- `assets/site.css`: the design (colours, type, layout, animation).
- `assets/site.js`: products, prices, Water Finder and its walk-through scenes, search, area check, quote, service and dealer sheets, bag and WhatsApp ordering.
- `img/hero-glass*.webp`: the hero water-glass photo (Pexels 416528), in desktop, 1200 px and phone sizes.
- `img/caustics.webp`: the moving water-light texture used on the dark sections.
- `img/p-*.webp`: background-free photos of the Signature purifiers (`-s` versions are the small thumbnails).
- `img/ph-<id>.webp`: photos of the commercial, industrial and project systems, one per product id (`-s` versions are the thumbnails). They are representative stock photos until PIYVO's own installation photos replace them.
- `img/sc-<place>.webp`: the Water Finder walk-through scenes (`-m` is the phone size, `-d` is the depth map that drives the 3D movement).
- `img/story-far.webp`, `img/story-near.webp`: the two layers of the moving 3D story photo.
- `fonts/`: self-hosted Instrument Serif and Inter (SIL Open Font License, see the LICENSE files).

## How the page works

- The hero asks "What brings you here?" with four tiles: a home purifier, a plant for a business, service, and an instant area check.
- Search opens from the search button, the floating bar, `Ctrl K` / `⌘K` or `/`. It finds products, services, AMC plans, towns, pincodes and answers to common questions.
- "Get a quote" and "Book a service" open short sheets where customers tap choices instead of typing. Every form sends a filled-in WhatsApp message.
- The Water Finder shows a slow 3D walk-through of the place the customer picks (office, hotel, factory, society, school and hospital, lab, pool and water park). Each scene is a photo plus a depth map, drawn with WebGL; without WebGL, or with reduced motion, the photo shows with a gentle zoom instead. The "Step inside" tiles under the finder open these scenes in one tap.
- To replace a product photo, save an 800 x 853 WebP as `img/ph-<id>.webp` and a 400 x 427 copy as `img/ph-<id>-s.webp`. To replace a scene, keep the same file names; a new depth map can be made with any monocular depth model (white is near, black is far).

## Common edits

- Prices and product details: the `P`, `COL` and `MOD` lists in `assets/site.js`. Each product's `k` holds extra search words.
- Business types and their suggested products: `USES` in `assets/site.js`.
- Service list and AMC plans: `SV` and `AMC` in `assets/site.js`.
- Places where PIYVO works: the `PL` list (map, chips and search), `ALIAS` (other spellings, such as Gurgaon) and `AREA` (pincode check) in `assets/site.js`.
- After changing `site.css` or `site.js`, bump the `?v=` number where `index.html` loads them (currently `?v=9`), so browsers fetch the new version.

Forms open WhatsApp with the message filled in, because GitHub Pages cannot receive form posts.

To publish, push to `main`. GitHub Pages deploys in about a minute.

## Photo credits

Stock photos are used under the Pexels, Unsplash and Pixabay licences, which allow free commercial use without attribution. Sources: hero glass Pexels 416528; scenes Pexels 6794970 (office), 16199068 (hotel), 34718930 (factory), 36342575 (society), 39198178 (school, sign removed), 11660582 (hospital), 5506058 (lab, board text blurred), 2259226 (pool), 13760398 (water park); products Pexels 39353208, 12726229, 372796, 33514501, 5712211, 24802113, 38127493, 10067450, 7298554, 4440143, Unsplash photo-1623986854615 and photo-1653543362916, Pixabay 87781.
