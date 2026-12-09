# VANTA — Owner Configuration & Publishing Guide

All products, prices, colors, sizes, images, Size Guide tables, and WhatsApp settings are managed from a single file: **`js/products.js`**.

## 1. Change the WhatsApp Number
Open `js/products.js` and update lines 16–17:
- `whatsappNumber`: international format without `+` (currently `"201123813905"`)
- `whatsappDisplay`: display format (currently `"01123813905"`)

## 2. Edit Product Prices or Names
Find the product inside `VANTA_CONFIG.products` in `js/products.js` and update:
- `priceNum` (used for numeric price sorting, e.g., `1650`)
- `priceLabel.en` and `priceLabel.ar` (displayed text)
- `name.en` and `name.ar`

## 3. Add or Remove a Product
- **Add:** Copy an existing product object inside `VANTA_CONFIG.products`, give it a unique `id` (e.g., `"vnt-h4"`), set its `category` (`"hoodies"`, `"tees"`, `"sweatpants"`, `"pants"`, `"outerwear"`, or `"accessories"`), and add its images to `images/`.
- **Remove:** Delete the product object from `VANTA_CONFIG.products` (and remove its `id` from `looksSection.outfits` if referenced there).

## 4. Add a New Color Variant & Assign Images
1. Save both `.jpg` and `.webp` files in `vanta-demo/images/` using lowercase filenames (e.g., `hoodie-olive.jpg` and `hoodie-olive.webp`).
2. Inside the product's `variants` array in `js/products.js`, add an object with a unique `id`, `name: { en, ar }`, `hex`, `available: true`, `imageJpg`, `imageWebp`, and `alt: { en, ar }`.
3. Only mark a color `available: true` when its actual matching image exists in `images/`.

## 5. Update Size Guide Measurements
Preliminary unisex body measurement ranges are defined in `VANTA_PRELIMINARY_BODY_CHARTS` in `js/products.js`. To add verified garment flat measurements for any product, open `VANTA_PRODUCT_SIZE_GUIDES` in `js/products.js`, fill its `rows` array with confirmed centimeter measurements, and set `measurementsConfirmed: true`.

## 6. Edit Campaign Content or Featured (New Arrivals) Products
- Set `isNewArrival: true` on up to 4 products to feature them in **New Arrivals**.
- Edit `translations.en.campaign` and `translations.ar.campaign` in `js/products.js` to update campaign copy.

## 7. Publish Updates to GitHub Pages
1. Commit and push all files in `vanta-demo/` (including `images/`, `css/`, `js/`, `index.html`, `404.html`, `robots.txt`, and `sitemap.xml`) to your GitHub repository.
2. Wait 1–2 minutes for GitHub Pages to rebuild and hard-refresh on mobile.
