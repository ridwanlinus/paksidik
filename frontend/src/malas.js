// Penunda muat gambar di bawah layar. Dengan `loading="lazy"` saja, Chrome
// masih meminta puluhan foto CDN beranda sebelum halaman selesai dimuat karena
// ambang jaraknya lebar. Direktif ini baru memasang `src` ketika elemen
// mendekati viewport, sehingga foto besar tidak berebut bandwidth dengan
// render awal. Elemen yang sudah terlihat langsung dipasang tanpa menunggu.
const JARAK = '500px 0px'

let pengamat
const alamat = new WeakMap()
const sudahTampil = new WeakSet()

function pasang(el) {
  const url = alamat.get(el)
  if (url && el.getAttribute('src') !== url) el.setAttribute('src', url)
}

function saatTerlihat(entries) {
  for (const e of entries) {
    if (!e.isIntersecting) continue
    sudahTampil.add(e.target)
    pasang(e.target)
    pengamat.unobserve(e.target)
  }
}

// Elemen yang sudah berada dekat viewport (mis. gambar pengganti saat warna
// unit diganti) dipasang seketika agar tidak berkedip.
function dekatViewport(el) {
  const kotak = el.getBoundingClientRect()
  return kotak.top < window.innerHeight + 500 && kotak.bottom > -500
}

export const vMalas = {
  mounted(el, { value }) {
    alamat.set(el, value)
    if (typeof IntersectionObserver !== 'function' || dekatViewport(el)) {
      sudahTampil.add(el)
      pasang(el)
      return
    }
    pengamat ??= new IntersectionObserver(saatTerlihat, { rootMargin: JARAK })
    pengamat.observe(el)
  },
  updated(el, { value, oldValue }) {
    alamat.set(el, value)
    if (value !== oldValue && sudahTampil.has(el)) pasang(el)
  },
  unmounted(el) {
    pengamat?.unobserve(el)
    alamat.delete(el)
    sudahTampil.delete(el)
  },
}
