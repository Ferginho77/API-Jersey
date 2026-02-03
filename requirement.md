Buatkan saya website berbasis Vite versi Javascript terbaru untuk brand jersey bernama "Look jersey" dimana dia menyediakan produk jersey yg beda dari yang lain dan mempunyai karakter. Dalam website ini atau landing page ini gunakan copywriting yang baik sehingga bisa menarik konsumen dalam mengklik tombol beli.

Dalam prinsipnya gunakan teknik AIDA.

Gunakan flat design dalam css di web ini dengan basic warna (coklat dan turunannya) dengan color pallete yang sesuai. Gunakan icon dari fontawesome, jangan gunakan emoji web.

Dalam struktur web ini gunakan section seperti :

Hero

Why

Product List

CTA (Tombol ini mengarah ke prefill text whatsapp ke nomor 081806691787)

Social Proof

Dan section lain yang relevan dalam konsep AIDA

Catatan : Jangan terlalu banyak section sehingga membuat orang lama berfikir, mungkin max 6 saja.

Pada product list silakan consume data dari Contentful CMS, gunakan library contentful yang sudah proven, jangan membuat fetch sendiri. Dengan credentials :

Spaces ID "7rytpgwb9shb"

Access Token "LjpC-StcO-RZFA6mZOns1H3L57Ae3SjJ1l9jK5QIevY"

Content Type "jerseys".

Field yang di gunakan dalam consume API adalah :
name 
description
price
category
image
picture
featured

jangan ambil field lain karena tidak ada, ikuti yang tertulis saja