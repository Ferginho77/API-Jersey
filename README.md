# Look Jersey — Vite (Vanilla JS)

Project starter untuk website Look Jersey (landing page).

## Fitur
- Vite (vanilla JS)
- Integrasi Contentful (pakai `contentful` library)
- Section: Hero, Why, Product List (dari Contentful), Call-to-action (WhatsApp), Social Proof
- Flat design dengan palette coklat

## Setup
1. Jalankan: `npm install`
2. Copy `.env.example` ke `.env` dan isi:

3. Jalankan dev server:

npm run dev

4. Buka http://localhost:5173

> Catatan: jangan commit file `.env` yang berisi token.

## Contentful
- Content Type: `jerseys` (fields digunakan: `name, description, price, category, image, picture, featured`)

## Pengembangan
- File utama: `src/main.js`
- Komponen product list: `src/components/ProductList.js`
- Integrasi Contentful: `src/contentful.js`
