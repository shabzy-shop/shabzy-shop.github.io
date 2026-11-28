# SHABZY Website

Responsive static storefront for SHABZY (shisha rentals, drinks and accessories) with product filters, a persistent cart, WhatsApp ordering and a rental quote form.

Live store: https://shabzy-shop.github.io/
Short link: https://shabzy-shop.github.io/1

## Hosted on GitHub Pages
The site is served from the `main` branch root of this repository (`shabzy-shop/shabzy-shop.github.io`). No build step is required. Opening a missing path such as `/1` loads `404.html`, which reads issue #1's title through the GitHub API and redirects to the URL in that title.

## Customize
- WhatsApp number: change `WHATSAPP_NUMBER` in `script.js` (digits only, international format; currently 2348126981631).
- Products: edit the `products` array in `script.js` (unique `id`, `name`, `category`, `description`, `image`).
- Product photos: images use free Pexels URLs via `photo(id)` in `script.js`. Swap IDs or use your own image URLs.
- Prices: deliberately not shown; customers are told prices and availability are confirmed on WhatsApp.
- Business text and sections: edit `index.html`; colours and layout: edit `styles.css`.
- Short links: edit the title of the corresponding issue in this repository (issue #1 points to the store).

## Notes
Front-end only: no payments or server-side orders. Cart contents are saved in the visitor's browser with localStorage. Orders and rental requests open WhatsApp for manual confirmation.
