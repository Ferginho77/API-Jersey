# Look Jersey — Vite (Vanilla JS)

Project starter untuk website Look Jersey (landing page) sesuai requirement.

## Fitur
- Vite (vanilla JS)
- Integrasi Contentful (pakai `contentful` library)
- Section: Hero, Why, Product List (dari Contentful), Call-to-action (WhatsApp), Social Proof
- Flat design dengan palette coklat

## Setup
1. Jalankan: `npm install`
2. Copy `.env.example` ke `.env` dan isi:

VITE_SPACE_ID=7rytpgwb9shb
VITE_ACCESS_TOKEN=YOUR_CONTENTFUL_ACCESS_TOKEN

3. Jalankan dev server:

npm run dev

4. Buka http://localhost:5173

> Catatan: jangan commit file `.env` yang berisi token.

## Contentful
- Content Type: `jerseys` (fields digunakan: `name, description, price, category, image, picture, featured`)

## WhatsApp CTA
Tombol "Beli" dan CTA akan membuka WhatsApp dengan pesan pra-isi ke nomor `081806691787` (format internasional `+6281806691787`).

## Pengembangan
- File utama: `src/main.js`
- Komponen product list: `src/components/ProductList.js`
- Integrasi Contentful: `src/contentful.js`

Jika Anda ingin saya langsung meng-install dependencies dan menjalankan dev server, konfirmasi agar saya eksekusi perintah `npm install` dan `npm run dev` di terminal.
