# Serix website concept

A design concept for a refreshed Serix website. This is not the official Serix site. Copy, figures and prices are drafts for review. Most product photos are AI-generated stand-ins, and logos belong to their owners. Forms don't send anything.

## Viewing it

Open the live preview from the link in this repository's About panel, or open `index.html` in a browser. There is no build step.

## What's here

- `index.html` and the other top-level pages: home, about, contact, customers, partners, legal pages and a 404 page.
- `solutions/`: one page per product.
- `css/styles.css`: shared styles. `css/pages.css`: inner-page layouts.
- `js/site.js`: builds the header, footer and light/dark theme switch. `js/page.js`: inner-page behaviour. `js/home.js`: homepage only.
- `assets/`: WebP photos, logos, icons and fonts.

## Fonts

Google Sans, self-hosted (latin and latin-ext, regular and bold), under the SIL Open Font License: see `assets/GoogleSans-OFL.txt`.

## Search engines

Every page carries `<meta name="robots" content="noindex">` so the concept isn't listed in search results.
