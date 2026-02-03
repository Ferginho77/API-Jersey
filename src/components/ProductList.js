import { getJerseys } from '../contentful.js'

export async function renderProductList(container){
  container.innerHTML = '<div class="section container"><h2>Our Jerseys</h2><div id="product-grid" class="grid"></div></div>'
  const grid = document.getElementById('product-grid')
  try{
    const items = await getJerseys()
    if (!items.length){
      grid.innerHTML = '<p>No products found.</p>'
      return
    }
    grid.innerHTML = items.map(it => `
      <div class="card">
        ${it.featured ? '<div class="badge">Featured</div>' : ''}
        <div class="card-image">
          <img src="${it.image || 'https://via.placeholder.com/400x300?text=No+Image'}" alt="${escapeHtml(it.name)}" loading="lazy" />
          ${it.price ? `<div class="price-badge">${escapeHtml(it.price)}</div>` : ''}
        </div>
        <h3>${escapeHtml(it.name)}</h3>
        <p style="color:var(--muted);">${escapeHtml(it.category)}</p>
        <p style="font-size:0.9rem;color:var(--muted);">${escapeHtml(it.description)}</p>
        <div style="margin-top:0.75rem"><a class="btn" href="${whatsappLink(it.name)}">Beli via WhatsApp</a></div>
      </div>
    `).join('')
  }catch(err){
    console.error(err);
    grid.innerHTML = '<p>Terjadi kesalahan saat memuat produk.</p>'
  }
}

function whatsappLink(productName){
  const phone = '6281806691787' // nomor internasional
  const text = encodeURIComponent(`Halo, saya tertarik dengan produk *${productName}* dari Look Jersey. Mohon info lebih lanjut.`)
  return `https://wa.me/${phone}?text=${text}`
}

function escapeHtml(text){
  if (text === null || text === undefined) return ''
  if (typeof text !== 'string') text = String(text)

  return text.replace(/[&<>"']/g, ch => ({
    '&':'&amp;',
    '<':'&lt;',
    '>':'&gt;',
    '"':'&quot;',
    "'":'&#39;'
  })[ch])
}

