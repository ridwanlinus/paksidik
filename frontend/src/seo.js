// Meta SEO per halaman: judul tab, deskripsi, canonical, dan Open Graph.
// Dipanggil router setiap kali rute berganti.

export const NAMA_SITUS = 'Gadai Cepat BPKB'
export const ASAL_SITUS = 'https://lease.najco.id'

function setMeta(kunci, nilai, atribut = 'name') {
  let el = document.head.querySelector(`meta[${atribut}="${kunci}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(atribut, kunci)
    document.head.appendChild(el)
  }
  el.setAttribute('content', nilai)
}

function setKanonikal(url) {
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', url)
}

/**
 * Memasang meta halaman.
 * @param {{judul: string, deskripsi?: string, kanonikal?: string, noindex?: boolean, gambar?: string}} opsi
 */
export function pasangMeta({ judul, deskripsi, kanonikal, noindex = false, gambar }) {
  const ringkas = deskripsi || ''
  const url = kanonikal || ASAL_SITUS + '/'

  document.title = judul
  setMeta('description', ringkas)
  setMeta('robots', noindex ? 'noindex, nofollow' : 'index, follow')
  setMeta('og:title', judul, 'property')
  setMeta('og:description', ringkas, 'property')
  setMeta('og:url', url, 'property')
  setMeta('og:type', 'website', 'property')
  setMeta('og:site_name', NAMA_SITUS, 'property')
  setMeta('twitter:title', judul)
  setMeta('twitter:description', ringkas)
  // Gambar hanya untuk halaman yang punya gambar; selain itu dibersihkan agar
  // tidak terbawa saat berpindah dari artikel ke halaman lain.
  if (gambar) {
    setMeta('og:image', gambar, 'property')
    setMeta('twitter:image', gambar)
    setMeta('twitter:card', 'summary_large_image')
  } else {
    document.head.querySelector('meta[property="og:image"]')?.remove()
    document.head.querySelector('meta[name="twitter:image"]')?.remove()
    setMeta('twitter:card', 'summary')
  }
  setKanonikal(url)
}

/** Menambahkan data terstruktur JSON-LD; elemen lama dengan id sama diganti. */
export function pasangJsonLd(id, data) {
  let el = document.getElementById(id)
  if (!el) {
    el = document.createElement('script')
    el.type = 'application/ld+json'
    el.id = id
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}
