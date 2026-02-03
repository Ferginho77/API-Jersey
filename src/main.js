import './styles.css'
import { renderProductList } from './components/ProductList.js'
import { getJerseys } from './contentful.js'

const app = document.getElementById('app')

app.innerHTML = `
  <header class="container header">
    <div class="brand">Look Jersey</div>
    <nav>
      <a class="btn" href="#products">Produk</a>
    </nav>
  </header>

  <main>
    <section class="hero container">
      <div class="copy">
        <h1>Jersey dengan karakter — beda dari yang lain</h1>
        <p>Koleksi kami didesain untuk tampil beda, nyaman dipakai, dan punya cerita. Temukan warna & karakter yang cocok dengan gaya Anda.</p>
        <div class="cta">
          <a class="btn" href="#products">Lihat Produk</a>
          <a class="btn secondary" href="https://wa.me/6281806691787?text=Halo%20Look%20Jersey%2C%20saya%20ingin%20tahu%20lebih%20lanjut%20tentang%20produk%20anda">Tanya via WhatsApp</a>
        </div>
      </div>
      <div class="visual">
        <img id="hero-img" src="https://via.placeholder.com/520x360?text=Look+Jersey" alt="Look Jersey" style="width:40%;border-radius:12px;object-fit:cover;"/>
      </div>
    </section>

    <section class="section container" id="why">
      <h2>Kenapa Look Jersey?</h2>
      <p style="color:var(--muted)">Kami fokus pada desain berkarakter, bahan nyaman, dan limited drops. Setiap jersey punya cerita — bukan hanya sekadar pakaian.</p>
      <div class="grid" style="margin-top:1rem">
        <div class="card"><i class="fa-solid fa-pen-nib"></i> Desain Unik</div>
        <div class="card"><i class="fa-solid fa-tshirt"></i> Material Nyaman</div>
        <div class="card"><i class="fa-solid fa-star"></i> Limited & Exclusive</div>
      </div>
    </section>

    <div id="products"></div>

    <section class="section container" id="social-proof">
      <h2>Customer Love</h2>
      <div class="grid">
        <div class="card">"Desainnya beda banget, kualitas mantap!" — Rafi</div>
        <div class="card">"Pakai enak, sering dapat pujian." — Dina</div>
      </div>
    </section>

    <section class="section container">
      <h2>Ready to get yours?</h2>
      <p style="color:var(--muted)">Klik beli untuk langsung menghubungi kami via WhatsApp dengan pesan prefill.</p>
      <a class="btn" href="https://wa.me/6281806691787?text=Halo%20Look%20Jersey%2C%20saya%20ingin%20membeli%20jersey">Beli via WhatsApp</a>
    </section>
  </main>

  <footer class="footer">
    <div class="container">© Look Jersey — All rights reserved.</div>
  </footer>
`

// Load product list (mounted into #products)
const mountPoint = document.getElementById('products')
renderProductList(mountPoint)

// Set hero image from featured product (if available)
async function setHeroImage(){
  try{
    const items = await getJerseys()
    const featured = items.find(i => i.featured) || items[0]
    if (featured && featured.image){
      const img = document.getElementById('hero-img')
      if (img){
        img.src = featured.image
        img.alt = featured.name || 'Look Jersey'
      }
    }
  }catch(err){
    console.error('Failed to load hero image', err)
  }
}
setHeroImage()

// Simple AIDA behavior: on load scroll to featured or top
window.addEventListener('load', () => {
  // no-op for now, placeholder for analytics or interaction tracking
})
