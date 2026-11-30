import { createRouter, createWebHistory } from 'vue-router'
import BerandaView from './views/BerandaView.vue'
import { cekSesi } from './auth'
import { ASAL_SITUS, pasangMeta } from './seo'

const LayananView = () => import('./views/LayananView.vue')
const PengajuanView = () => import('./views/PengajuanView.vue')

const routes = [
  {
    path: '/',
    name: 'beranda',
    component: BerandaView,
    meta: {
      judul: 'Gadai Cepat BPKB — Dana Tunai Jaminan BPKB & Unit Baru',
      deskripsi:
        'Pinjaman dana tunai dengan jaminan BPKB motor atau mobil serta pembelian unit baru. Proses mudah, dana cair 1-3 hari kerja, diawasi OJK.',
    },
  },
  {
    path: '/layanan',
    name: 'layanan',
    component: LayananView,
    meta: {
      judul: 'Pilih Layanan — Gadai Cepat BPKB',
      deskripsi:
        'Pilih layanan gadai BPKB atau unit baru, lalu tentukan jenis kendaraan motor atau mobil untuk membuka formulir pengajuan.',
    },
  },
  {
    path: '/tentang',
    name: 'tentang',
    component: () => import('./views/TentangView.vue'),
    meta: {
      judul: 'Tentang Kami — Gadai Cepat BPKB',
      deskripsi:
        'Agen resmi pembiayaan yang membantu masyarakat mendapatkan pinjaman dana jaminan BPKB serta pengajuan motor dan mobil baru di seluruh Indonesia.',
    },
  },
  {
    path: '/pembiayaan',
    name: 'pembiayaan',
    component: () => import('./views/PembiayaanView.vue'),
    // Judul, deskripsi, dan og:image dipasang komponen (termasuk FAQ terstruktur).
    meta: { dinamis: true },
  },
  {
    path: '/unit-baru',
    name: 'unit-baru',
    component: () => import('./views/UnitBaruView.vue'),
    meta: {
      judul: 'Katalog Unit Baru Motor & Mobil — Gadai Cepat BPKB',
      deskripsi:
        'Daftar harga OTR unit baru motor dan mobil lengkap dengan merek, jenis, dan pilihan warna. Ajukan pembelian unit baru lewat Gadai Cepat BPKB.',
    },
  },
  {
    path: '/artikel',
    name: 'artikel',
    component: () => import('./views/ArtikelView.vue'),
    meta: {
      judul: 'Artikel Otomotif & Gadai BPKB — Gadai Cepat BPKB',
      deskripsi:
        'Bacaan seputar gadai BPKB, harga unit baru, perawatan kendaraan, dan tips keuangan kendaraan dari Gadai Cepat BPKB.',
    },
  },
  {
    path: '/cari',
    name: 'cari',
    component: () => import('./views/CariView.vue'),
    meta: {
      judul: 'Cari Unit & Artikel — Gadai Cepat BPKB',
      deskripsi:
        'Telusuri katalog unit baru mobil dan motor serta artikel Gadai Cepat BPKB dalam satu pencarian.',
      noindex: true,
    },
  },
  {
    path: '/artikel/:slug',
    name: 'artikel-detail',
    component: () => import('./views/ArtikelDetailView.vue'),
    // Judul dan deskripsi dipasang oleh komponen setelah artikel dimuat.
    meta: { dinamis: true },
  },
  {
    path: '/ajukan/:kategori/:jenis',
    name: 'ajukan',
    component: PengajuanView,
    meta: {
      judul: 'Ajukan Pinjaman — Gadai Cepat BPKB',
      deskripsi:
        'Isi data pemohon untuk mengajukan pinjaman dana tunai jaminan BPKB atau pembelian unit baru. Setelah terkirim, ringkasan diteruskan ke WhatsApp.',
    },
  },
  {
    path: '/administrator/login',
    name: 'login',
    component: () => import('./views/LoginView.vue'),
    meta: { judul: 'Masuk Administrator — Gadai Cepat BPKB', noindex: true },
  },
  {
    path: '/administrator',
    name: 'admin',
    component: () => import('./views/AdminView.vue'),
    meta: { wajibLogin: true, judul: 'Papan Pengajuan — Gadai Cepat BPKB', noindex: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  // Pindah halaman selalu mulai dari atas, termasuk saat membuka artikel dari daftar.
  scrollBehavior: () => ({ top: 0 }),
})

// Area administrator hanya boleh dibuka bila sesi login masih valid.
router.beforeEach(async (to) => {
  if (!to.meta.wajibLogin) return true
  const sesi = await cekSesi()
  if (sesi) return true
  return { name: 'login', query: { lanjut: to.fullPath } }
})

// Judul, deskripsi, dan canonical mengikuti halaman yang sedang dibuka.
router.afterEach((to) => {
  if (to.meta.dinamis) return
  pasangMeta({
    judul: to.meta.judul || 'Gadai Cepat BPKB',
    deskripsi: to.meta.deskripsi,
    kanonikal: ASAL_SITUS + to.path,
    noindex: !!to.meta.noindex,
    gambar: to.meta.gambar,
  })
})

export default router
