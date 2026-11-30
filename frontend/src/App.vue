<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { tautanWhatsApp, WA_TAMPILAN } from './layanan'

const route = useRoute()
const router = useRouter()
const menuTerbuka = ref(false)

// Kolom pencarian di header mengarah ke halaman pencarian situs.
const kataKunci = ref(typeof route.query.q === 'string' ? route.query.q : '')

function cari() {
  const q = kataKunci.value.trim()
  router.push({ name: 'cari', query: q ? { q } : {} })
  menuTerbuka.value = false
}

// Saat halaman pencarian dibuka lewat URL, isi kolom ikut menyesuaikan.
watch(
  () => route.query.q,
  (nilai) => {
    const teks = typeof nilai === 'string' ? nilai : ''
    if (teks !== kataKunci.value) kataKunci.value = teks
  },
)

const tautanWa = tautanWhatsApp(
  'Halo, saya ingin bertanya tentang pinjaman dana tunai dengan jaminan BPKB.',
)

watch(
  () => route.fullPath,
  () => {
    menuTerbuka.value = false
  },
)
</script>

<template>
  <div class="aplikasi">
    <header class="topbar">
      <div class="topbar-isi">
        <RouterLink to="/" class="merek">
          <img
            src="/logo.png"
            alt="Gadai Cepat BPKB"
            class="merek-gambar"
            width="111"
            height="58"
          />
          <span class="sr-saja">Kembali ke beranda</span>
        </RouterLink>

        <button
          type="button"
          class="tombol-menu"
          :aria-expanded="menuTerbuka"
          aria-controls="nav-utama"
          :aria-label="menuTerbuka ? 'Tutup menu' : 'Buka menu'"
          @click="menuTerbuka = !menuTerbuka"
        >
          <span class="garis-menu" aria-hidden="true"></span>
          <span class="garis-menu" aria-hidden="true"></span>
          <span class="garis-menu" aria-hidden="true"></span>
        </button>

        <nav
          id="nav-utama"
          class="nav-utama"
          :class="{ terbuka: menuTerbuka }"
          aria-label="Menu utama"
        >
          <RouterLink to="/">Beranda</RouterLink>
          <RouterLink to="/unit-baru">Unit Baru</RouterLink>
          <RouterLink to="/artikel">Artikel</RouterLink>
          <RouterLink to="/tentang">Tentang Kami</RouterLink>
        </nav>

        <form class="cari-header" role="search" @submit.prevent="cari">
          <label class="sr-saja" for="cari-situs">Cari unit atau artikel</label>
          <input
            id="cari-situs"
            v-model="kataKunci"
            type="search"
            placeholder="Cari unit atau artikel"
            autocomplete="off"
          />
          <button type="submit" aria-label="Cari">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M16.5 16.5 21 21" />
            </svg>
          </button>
        </form>
      </div>
    </header>

    <main class="container">
      <router-view />
    </main>

    <footer v-if="!route.path.startsWith('/administrator')" class="kaki">
      <div class="kaki-isi">
        <div class="kaki-kolom">
          <p class="kaki-nama">Gadai Cepat BPKB</p>
          <p class="kaki-tagline">Solusi Tepat Kebutuhan Anda</p>
          <p class="kaki-ringkas">
            Pinjaman dana tunai dengan jaminan BPKB motor dan mobil, ditindaklanjuti
            langsung lewat WhatsApp.
          </p>
        </div>

        <nav class="kaki-kolom" aria-label="Layanan">
          <h2 class="kaki-judul">Layanan</h2>
          <div class="kaki-daftar">
            <RouterLink to="/pembiayaan">Dana Tunai</RouterLink>
            <RouterLink :to="{ name: 'unit-baru', query: { jenis: 'mobil' } }">Kredit Mobil</RouterLink>
            <RouterLink :to="{ name: 'unit-baru', query: { jenis: 'motor' } }">Kredit Motor</RouterLink>
            <RouterLink to="/layanan">Pilih layanan</RouterLink>
          </div>
        </nav>

        <nav class="kaki-kolom" aria-label="Informasi">
          <h2 class="kaki-judul">Informasi</h2>
          <div class="kaki-daftar">
            <RouterLink to="/cari">Cari unit &amp; artikel</RouterLink>
            <RouterLink to="/artikel">Artikel</RouterLink>
            <RouterLink to="/tentang">Tentang Kami</RouterLink>
            <RouterLink to="/pembiayaan">Syarat &amp; alur pengajuan</RouterLink>
            <RouterLink to="/administrator" class="kaki-admin">Masuk administrator</RouterLink>
          </div>
        </nav>

        <div class="kaki-kolom">
          <h2 class="kaki-judul">Hubungi Kami</h2>
          <a class="kaki-wa" :href="tautanWa" target="_blank" rel="noopener">
            <span class="kaki-wa-label">WhatsApp</span>
            <span class="kaki-wa-angka">{{ WA_TAMPILAN }}</span>
          </a>
          <p class="kaki-kontak-catat">Tim kami membalas lewat WhatsApp.</p>
          <RouterLink to="/layanan" class="kaki-tombol">Ajukan pinjaman</RouterLink>
        </div>
      </div>

      <div class="kaki-bawah">
        <p>© 2026 Gadai Cepat BPKB — pinjaman dana tunai dengan jaminan BPKB motor dan mobil.</p>
      </div>
    </footer>
  </div>
</template>

<style>
:root {
  /* Permukaan & teks */
  --latar: #ffffff;
  --permukaan: #ffffff;
  --permukaan-lembut: #f6f6f6;
  --garis: #dedede;
  --garis-tegas: #cfcfcf;
  --teks: #141414;
  --teks-lembut: #4a4a4a;
  --teks-samar: #6b6b6b;

  /* Warna utama: hitam, dengan kuning lebah sebagai aksen ajakan. */
  --utama: #111111;
  --utama-gelap: #000000;
  --utama-cerah: #8a6500;
  --utama-tipis: #fdf6df;
  --aksen: #f5c400;
  --aksen-gelap: #6b5300;
  --aksen-cerah: #ffd633;
  --aksen-tipis: #fff8e1;
  --gradien-utama: linear-gradient(135deg, #2f2f2f 0%, #111111 100%);
  --gradien-gelap: linear-gradient(135deg, #000000 0%, #111111 60%, #2a2a2a 100%);
  --cincin: 0 0 0 3px rgba(245, 196, 0, 0.35);

  /* Warna status pipeline */
  --biru: #1d4ed8;
  --biru-tipis: #e0eaff;
  --kuning: #d97706;
  --kuning-tipis: #fef3c7;
  --hijau: #059669;
  --hijau-tipis: #d1fae5;
  --merah: #e11d48;
  --merah-tipis: #ffe4e6;

  /* Bayangan */
  --bayang-kartu: 0 1px 2px rgba(0, 0, 0, 0.05), 0 12px 28px -18px rgba(0, 0, 0, 0.3);
  --bayang-angkat: 0 2px 4px rgba(0, 0, 0, 0.06), 0 18px 30px -16px rgba(0, 0, 0, 0.36);
}

* {
  -webkit-tap-highlight-color: transparent;
}

/* Hero beranda memakai latar selebar viewport (100vw). Satuan itu ikut
   menghitung lebar scrollbar, jadi kelebihannya dipotong di akar dokumen agar
   tidak memunculkan scroll horizontal. Dipasang di html (bukan body) supaya
   kolom sticky di halaman lain tetap menempel ke viewport. */
html {
  overflow-x: hidden;
}

.sr-saja {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

body {
  margin: 0;
  font-family:
    'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif;
  color: var(--teks);
  background-color: var(--latar);
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
}

.topbar {
  position: relative;
  background: #fff;
  color: var(--teks);
  border-bottom: 1px solid var(--garis);
  box-shadow: 0 2px 10px -6px rgba(0, 0, 0, 0.22);
}

.topbar-isi {
  max-width: 1000px;
  margin: 0 auto;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.merek {
  display: flex;
  align-items: center;
  min-width: 0;
  gap: 10px;
  color: inherit;
  text-decoration: none;
  border-radius: 10px;
}
.merek:focus-visible {
  outline: none;
}

.nav-utama {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 2px;
}
.nav-utama a {
  padding: 7px 11px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--teks);
  text-decoration: none;
  white-space: nowrap;
  border-radius: 6px;
  transition:
    background 0.15s ease,
    color 0.15s ease;
}
.nav-utama a:hover {
  color: var(--aksen-gelap);
  background: var(--permukaan-lembut);
}
.nav-utama a.router-link-exact-active {
  color: var(--aksen-gelap);
  background: var(--aksen-tipis);
  box-shadow: inset 0 -2px 0 var(--aksen);
}
.nav-utama a:focus-visible {
  outline: none;
}

/* Kolom pencarian situs di header. */
.cari-header {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 0 1 230px;
  min-width: 0;
  margin-left: auto;
}
.cari-header input {
  flex: 1 1 auto;
  min-width: 0;
  width: 100%;
  padding: 8px 12px;
  font-family: inherit;
  font-size: 0.8rem;
  color: var(--teks);
  background: var(--permukaan-lembut);
  border: 1px solid var(--garis);
  border-radius: 8px;
}
.cari-header input::placeholder {
  color: var(--teks-samar);
}
.cari-header input:focus-visible {
  outline: none;
  background: #fff;
  border-color: var(--utama-cerah);
  box-shadow: var(--cincin);
}
.cari-header button {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 34px;
  height: 34px;
  padding: 0;
  color: #141414;
  background: var(--aksen);
  border: 0;
  border-radius: 8px;
}
.cari-header button:hover {
  background: var(--aksen-cerah);
}
.cari-header button:focus-visible {
  outline: 2px solid var(--utama-cerah);
  outline-offset: 2px;
}
.cari-header svg {
  width: 16px;
  height: 16px;
}

/* Tombol hamburger hanya dipakai di layar sempit. */
.tombol-menu {
  display: none;
  flex: 0 0 auto;
  place-items: center;
  align-content: center;
  justify-content: center;
  gap: 4px;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 1px solid var(--garis-tegas);
  border-radius: 8px;
  background: #fff;
  color: var(--teks);
}
.tombol-menu:hover {
  background: var(--permukaan-lembut);
}
.tombol-menu:focus-visible {
  outline: none;
}
.tombol-menu .garis-menu {
  display: block;
  width: 18px;
  height: 2px;
  border-radius: 2px;
  background: currentColor;
  transition:
    transform 0.2s ease,
    opacity 0.2s ease;
}
.tombol-menu[aria-expanded='true'] .garis-menu:nth-child(1) {
  transform: translateY(6px) rotate(45deg);
}
.tombol-menu[aria-expanded='true'] .garis-menu:nth-child(2) {
  opacity: 0;
}
.tombol-menu[aria-expanded='true'] .garis-menu:nth-child(3) {
  transform: translateY(-6px) rotate(-45deg);
}

.merek-gambar {
  display: block;
  width: auto;
  height: 58px;
}

.merek-teks {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.merek-nama {
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.merek-teks small {
  font-size: 0.68rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--teks-samar);
}

.aplikasi {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.container {
  flex: 1 0 auto;
  width: 100%;
  box-sizing: border-box;
  padding: 18px 16px 40px;
  max-width: 1000px;
  margin: 0 auto;
}

.kaki {
  background: #141414;
  color: rgba(255, 255, 255, 0.8);
  border-top: 3px solid var(--aksen);
}

.kaki-isi {
  max-width: 1000px;
  margin: 0 auto;
  padding: 26px 16px 22px;
  display: grid;
  gap: 22px;
}

.kaki-kolom {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.kaki-nama {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  color: #fff;
}

.kaki-tagline {
  margin: 0;
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.58);
}

.kaki-ringkas {
  margin: 2px 0 0;
  max-width: 34ch;
  font-size: 0.78rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.7);
}

.kaki-judul {
  margin: 0;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #f5c400;
}

.kaki-daftar {
  display: flex;
  flex-direction: column;
  gap: 7px;
  font-size: 0.82rem;
}

.kaki-daftar a {
  width: max-content;
  color: rgba(255, 255, 255, 0.78);
  text-decoration: none;
}

.kaki-daftar a:hover {
  color: #fff;
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-color: var(--aksen);
}

.kaki-admin {
  color: rgba(255, 255, 255, 0.5) !important;
}

.kaki-wa {
  display: flex;
  flex-direction: column;
  gap: 1px;
  width: max-content;
  color: #fff;
  text-decoration: none;
}

.kaki-wa-label {
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.62);
}

.kaki-wa-angka {
  font-size: 1.08rem;
  font-weight: 700;
  white-space: nowrap;
}

.kaki-wa:hover .kaki-wa-angka {
  color: var(--aksen);
}

.kaki-kontak-catat {
  margin: 0;
  font-size: 0.76rem;
  color: rgba(255, 255, 255, 0.62);
}

.kaki-tombol {
  display: inline-block;
  width: max-content;
  margin-top: 6px;
  padding: 10px 16px;
  font-size: 0.8rem;
  font-weight: 700;
  color: #141414;
  text-decoration: none;
  background: var(--aksen);
  border-radius: 6px;
}

.kaki-tombol:hover {
  background: var(--aksen-cerah);
}

.kaki-bawah {
  border-top: 1px solid rgba(255, 255, 255, 0.16);
}

.kaki-bawah p {
  max-width: 1000px;
  margin: 0 auto;
  padding: 14px 16px 20px;
  font-size: 0.74rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.55);
}

@media (min-width: 900px) {
  .kaki-isi {
    max-width: 1120px;
    padding: 30px 24px 26px;
    grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
    gap: 28px;
  }
  .kaki-bawah p {
    max-width: 1120px;
    padding: 14px 24px 22px;
  }
}

h1 {
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  margin: 0;
}

h2 {
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  margin: 0 0 12px;
}

.kartu {
  background: var(--permukaan);
  border: 1px solid var(--garis);
  border-radius: 16px;
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: var(--bayang-kartu);
}

input,
select,
textarea,
button {
  font-family: inherit;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease,
    background 0.15s ease,
    transform 0.12s ease;
}

input:focus-visible,
select:focus-visible,
textarea:focus-visible {
  outline: none;
  border-color: var(--utama-cerah);
  box-shadow: var(--cincin);
}

button {
  cursor: pointer;
}

/* Layar lebar: kontainer dan topbar ikut melebar. */
@media (min-width: 900px) {
  .container {
    max-width: 1120px;
    padding: 28px 24px 56px;
  }
  .topbar-isi {
    max-width: 1120px;
    padding: 14px 24px;
  }
  h1 {
    font-size: 1.12rem;
  }
  .merek-nama {
    font-size: 1.12rem;
  }
}

/* Tablet: kolom pencarian dan menu dirapatkan agar tetap satu baris. */
@media (min-width: 521px) and (max-width: 899px) {
  .cari-header {
    flex-basis: 180px;
  }
  .nav-utama a {
    padding: 7px 9px;
  }
}

/* Layar lebar: merek kiri, menu tepat di tengah, pencarian kanan. */
@media (min-width: 700px) {
  .topbar-isi {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    column-gap: 10px;
  }
  .merek {
    justify-self: start;
  }
  .nav-utama {
    justify-self: center;
    justify-content: center;
  }
  .cari-header {
    justify-self: end;
    width: 100%;
    max-width: 230px;
    margin-left: 0;
  }
}

@media (max-width: 520px) {
  .container {
    padding: 14px 12px 36px;
  }
  .topbar-isi {
    padding: 10px 12px;
  }
  .merek-gambar {
    height: 46px;
  }
  /* Layar sempit: hamburger sejajar dengan merek, menu turun sebagai panel. */
  .topbar-isi {
    flex-wrap: wrap;
    gap: 10px;
  }
  .tombol-menu {
    display: grid;
    margin-left: auto;
  }
  /* Kolom pencarian pindah ke barisnya sendiri, selebar layar. */
  .cari-header {
    order: 3;
    flex: 1 1 100%;
    max-width: none;
    margin-top: 2px;
  }
  .nav-utama {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    z-index: 30;
    display: none;
    flex-direction: column;
    align-items: stretch;
    gap: 2px;
    padding: 8px 12px 12px;
    background: #fff;
    border-top: 1px solid var(--garis);
    border-bottom: 1px solid var(--garis);
    box-shadow: 0 22px 34px -24px rgba(0, 0, 0, 0.55);
  }
  .nav-utama.terbuka {
    display: flex;
  }
  .nav-utama a {
    padding: 11px 12px;
    font-size: 0.86rem;
    border-radius: 10px;
  }
  /* Tagline disembunyikan di layar sempit agar merek tidak terpotong. */
  .merek-teks small {
    display: none;
  }
}
</style>
