<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import SimulasiAngsuran from '../components/SimulasiAngsuran.vue'
import PilihUnit from '../components/PilihUnit.vue'
import UnitPopuler from '../components/UnitPopuler.vue'
import { tautanWhatsApp } from '../layanan'
import {
  CDN_TIPE_BODY,
  CDN_TIPE_MOTOR,
  GAMBAR_TIPE_BODY,
  GAMBAR_TIPE_MOTOR,
  KATEGORI_MOBIL,
  KATEGORI_MOTOR,
  URUTAN_MEREK,
  URUTAN_MEREK_MOTOR,
} from '../tipe'
import { MOBIL_POPULER, MOTOR_POPULER } from '../populer'

const router = useRouter()

// Tiga tulisan terbaru di bawah bagian unit baru. Data artikel (34 kB) diunduh
// saat browser menganggur supaya tidak berebut dengan render awal beranda.
const artikelTerbaru = ref([])
const batasIdle =
  typeof requestIdleCallback === 'function'
    ? (fn) => requestIdleCallback(fn, { timeout: 2000 })
    : (fn) => setTimeout(fn, 800)

onMounted(() => {
  batasIdle(async () => {
    const { daftarArtikel } = await import('../artikel/daftar')
    artikelTerbaru.value = [...daftarArtikel]
      .sort((a, b) => b.iso.localeCompare(a.iso))
      .slice(0, 3)
  })
})

// Hero — tombol simulasi membuka WhatsApp dengan pesan siap kirim.
const tautanSimulasi = tautanWhatsApp(
  'Halo, saya ingin simulasi pinjaman dana tunai dengan jaminan BPKB. Mohon informasi angsuran dan syaratnya.',
)

// Tiga pintu layanan di beranda.
const layananCepat = [
  {
    label: 'Solusi Dana Tunai',
    ket: 'Dana tunai jaminan BPKB',
    to: { name: 'pembiayaan' },
    svg: '<path fill="currentColor" d="M240 52H16A12 12 0 0 0 4 64v128a12 12 0 0 0 12 12h224a12 12 0 0 0 12-12V64a12 12 0 0 0-12-12m-58.79 128H74.79A60.18 60.18 0 0 0 28 133.21v-10.42A60.18 60.18 0 0 0 74.79 76h106.42A60.18 60.18 0 0 0 228 122.79v10.42A60.18 60.18 0 0 0 181.21 180M228 97.94A36.23 36.23 0 0 1 206.06 76H228ZM49.94 76A36.23 36.23 0 0 1 28 97.94V76ZM28 158.06A36.23 36.23 0 0 1 49.94 180H28ZM206.06 180A36.23 36.23 0 0 1 228 158.06V180ZM128 88a40 40 0 1 0 40 40a40 40 0 0 0-40-40m0 56a16 16 0 1 1 16-16a16 16 0 0 1-16 16"/>',
  },
  {
    label: 'Kredit Mobil',
    ket: 'Katalog unit baru',
    to: { name: 'unit-baru', query: { jenis: 'mobil' } },
    svg: '<path fill="currentColor" d="M240 100h-8.2l-26.72-60.12A20 20 0 0 0 186.8 28H69.2a20 20 0 0 0-18.28 11.88L24.2 100H16a12 12 0 0 0 0 24h4v76a20 20 0 0 0 20 20h28a20 20 0 0 0 20-20v-20h80v20a20 20 0 0 0 20 20h28a20 20 0 0 0 20-20v-76h4a12 12 0 0 0 0-24M71.8 52h112.4l21.33 48H50.47ZM64 196H44v-16h20Zm128 0v-16h20v16Zm20-40H44v-32h168Z"/>',
  },
  {
    label: 'Kredit Motor',
    ket: 'Katalog unit baru',
    to: { name: 'unit-baru', query: { jenis: 'motor' } },
    svg: '<path fill="currentColor" d="M208 112h-1.69l-3.5-11.8c1.71-.15 3.44-.24 5.19-.24a12 12 0 0 0 0-24h-12.37l-8.12-27.41A12 12 0 0 0 176 40h-32a12 12 0 0 0 0 24h23l3.56 12H152c-19.44 0-35.32 4.62-45.92 13.37a12 12 0 0 1-12.56 1.52c-13.13-6-57.19-25-61.65-26.89l-5.27-2.24S22.4 60 20 60a12 12 0 0 0-4.61 23.08c1.72.73 43.67 18.5 68.2 29.66a36.25 36.25 0 0 0 15 3.23a35.78 35.78 0 0 0 22.78-8.09c5.74-4.73 15.58-7.48 27.89-7.84a84 84 0 0 0-24.4 48H94.48a48 48 0 1 0 0 24H136a12 12 0 0 0 12-12a60 60 0 0 1 31.8-52.94l3.5 11.8A48 48 0 1 0 208 112M48 172h20.77a24 24 0 1 1 0-24H48a12 12 0 0 0 0 24m160 12a24 24 0 0 1-17.4-40.5l5.89 19.91A12 12 0 0 0 208 172a12.3 12.3 0 0 0 3.41-.49a12 12 0 0 0 8.1-14.92l-5.91-19.92A24 24 0 0 1 208 184"/>',
  },
]

// Penjelasan tiga layanan: dana tunai (jaminan BPKB) dan kredit unit baru.
const penjelasanLayanan = [
  {
    kunci: 'dana-tunai',
    judul: 'Solusi Dana Tunai',
    ringkas: 'Pinjaman dana tunai dengan jaminan BPKB mobil atau motor.',
    isi: 'Kendaraan tetap Anda pakai sehari-hari; yang diserahkan sebagai jaminan hanya BPKB-nya. Cocok untuk kebutuhan mendesak, modal usaha, atau biaya pendidikan tanpa harus menjual kendaraan.',
    poin: [
      'Pencairan 1–3 hari kerja setelah dokumen lengkap',
      'Tenor hingga 47 bulan untuk BPKB mobil, 35 bulan untuk motor',
      'Plafon Rp25–200 juta untuk BPKB mobil',
    ],
    cta: 'Detail Dana Tunai',
    to: { name: 'pembiayaan' },
    svg: '<path fill="currentColor" d="M240 52H16A12 12 0 0 0 4 64v128a12 12 0 0 0 12 12h224a12 12 0 0 0 12-12V64a12 12 0 0 0-12-12m-58.79 128H74.79A60.18 60.18 0 0 0 28 133.21v-10.42A60.18 60.18 0 0 0 74.79 76h106.42A60.18 60.18 0 0 0 228 122.79v10.42A60.18 60.18 0 0 0 181.21 180M228 97.94A36.23 36.23 0 0 1 206.06 76H228ZM49.94 76A36.23 36.23 0 0 1 28 97.94V76ZM28 158.06A36.23 36.23 0 0 1 49.94 180H28ZM206.06 180A36.23 36.23 0 0 1 228 158.06V180ZM128 88a40 40 0 1 0 40 40a40 40 0 0 0-40-40m0 56a16 16 0 1 1 16-16a16 16 0 0 1-16 16"/>',
  },
  {
    kunci: 'kredit-mobil',
    judul: 'Kredit Mobil',
    ringkas: 'Pembiayaan mobil baru, dari city car sampai MPV keluarga.',
    isi: 'Pilih unit di katalog kami lalu ajukan kreditnya. Tim akan membantu menyusun uang muka dan angsuran bulanan sesuai anggaran Anda, dengan dokumen yang sederhana.',
    poin: [
      'Pilihan unit baru dari berbagai merek dan kategori',
      'Uang muka dan tenor disepakati bersama tim',
      'Pengajuan bisa dilakukan online',
    ],
    cta: 'Lihat katalog mobil',
    to: { name: 'unit-baru', query: { jenis: 'mobil' } },
    svg: '<path fill="currentColor" d="M240 100h-8.2l-26.72-60.12A20 20 0 0 0 186.8 28H69.2a20 20 0 0 0-18.28 11.88L24.2 100H16a12 12 0 0 0 0 24h4v76a20 20 0 0 0 20 20h28a20 20 0 0 0 20-20v-20h80v20a20 20 0 0 0 20 20h28a20 20 0 0 0 20-20v-76h4a12 12 0 0 0 0-24M71.8 52h112.4l21.33 48H50.47ZM64 196H44v-16h20Zm128 0v-16h20v16Zm20-40H44v-32h168Z"/>',
  },
  {
    kunci: 'kredit-motor',
    judul: 'Kredit Motor',
    ringkas: 'Pembiayaan motor baru untuk mobilitas harian dan usaha.',
    isi: 'Motor jadi alat kerja sekaligus transportasi sehari-hari. Pilih motor yang Anda inginkan di katalog, ajukan, lalu tim kami mengonfirmasi skema angsuran yang paling ringan.',
    poin: [
      'Motor baru dari merek yang tersedia di katalog',
      'Angsuran bulanan mengikuti tenor pilihan',
      'Proses pengajuan ringkas lewat website',
    ],
    cta: 'Lihat katalog motor',
    to: { name: 'unit-baru', query: { jenis: 'motor' } },
    svg: '<path fill="currentColor" d="M208 112h-1.69l-3.5-11.8c1.71-.15 3.44-.24 5.19-.24a12 12 0 0 0 0-24h-12.37l-8.12-27.41A12 12 0 0 0 176 40h-32a12 12 0 0 0 0 24h23l3.56 12H152c-19.44 0-35.32 4.62-45.92 13.37a12 12 0 0 1-12.56 1.52c-13.13-6-57.19-25-61.65-26.89l-5.27-2.24S22.4 60 20 60a12 12 0 0 0-4.61 23.08c1.72.73 43.67 18.5 68.2 29.66a36.25 36.25 0 0 0 15 3.23a35.78 35.78 0 0 0 22.78-8.09c5.74-4.73 15.58-7.48 27.89-7.84a84 84 0 0 0-24.4 48H94.48a48 48 0 1 0 0 24H136a12 12 0 0 0 12-12a60 60 0 0 1 31.8-52.94l3.5 11.8A48 48 0 1 0 208 112M48 172h20.77a24 24 0 1 1 0-24H48a12 12 0 0 0 0 24m160 12a24 24 0 0 1-17.4-40.5l5.89 19.91A12 12 0 0 0 208 172a12.3 12.3 0 0 0 3.41-.49a12 12 0 0 0 8.1-14.92l-5.91-19.92A24 24 0 0 1 208 184"/>',
  },
]

// Alur pengajuan ringkas di beranda.
const langkahBeranda = [
  {
    judul: 'Isi Formulir Pengajuan',
    isi: 'Ajukan pembiayaan dengan mengisi form di website atau langsung hubungi marketing kami.',
    svg: '<path d="M7 3h7l4 4v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v4h4"/><path d="M9 12h6M9 16h4"/>',
  },
  {
    judul: 'Kami Menghubungi Anda',
    isi: 'Tim akan mengonfirmasi dan memverifikasi data pengajuan Anda.',
    svg: '<path d="M4 5h16v11H9l-4 4V5Z"/><path d="M8 9h8M8 12.5h5"/>',
  },
  {
    judul: 'Proses Persetujuan',
    isi: 'Data Anda diproses untuk analisis dan persetujuan pembiayaan.',
    svg: '<path d="M9 4h6v3H9z"/><path d="M9 5.5H6v15h12v-15h-3"/><path d="M9.5 13.5l2 2 3.5-4"/>',
  },
  {
    judul: 'Pembiayaan Siap Diproses',
    isi: 'Setelah disetujui, pembiayaan segera diproses sesuai produk pilihan Anda.',
    svg: '<circle cx="12" cy="12" r="9"/><path d="M8.5 12.3l2.4 2.4 4.6-4.8"/>',
  },
]

// Kartu pencarian di hero membuka halaman pencarian situs.
const kataKunci = ref('')
const pesanCari = ref('')

function cariMobil() {
  const q = kataKunci.value.trim()
  if (!q) {
    pesanCari.value = 'Ketik dulu unit atau topik yang ingin dicari.'
    return
  }
  pesanCari.value = ''
  router.push({ name: 'cari', query: { q } })
}
</script>

<template>
  <section class="beranda">
    <section class="hero">
      <div class="hero-latar" aria-hidden="true">
        <img class="hero-panel" src="/hero/hero-panel-4.webp" alt="" decoding="async" />
        <img
          class="hero-panel hero-panel-dua"
          src="/hero/hero-panel-5.webp"
          alt=""
          decoding="async"
        />
        <div class="hero-tirai"></div>
        <img
          class="hero-kendaraan"
          src="/hero/hero-kendaraan.webp"
          alt="Ilustrasi mobil dan motor yang dapat dijaminkan BPKB-nya"
          width="1500"
          height="759"
          fetchpriority="high"
          decoding="async"
        />
      </div>

      <div class="hero-isi">
        <div class="hero-teks">
          <p class="eyebrow">Diawasi OJK</p>
          <h1>Butuh Dana Cepat? Gadaikan BPKB Anda.</h1>
          <p class="hero-copy">
            Pinjaman dana tunai dengan jaminan BPKB mobil atau motor melalui Gadai Cepat BPKB —
            perusahaan pembiayaan terpercaya diawasi OJK. Proses mudah, dana cair 1-3 hari kerja.
          </p>
          <div class="hero-aksi">
            <RouterLink to="/layanan" class="tombol tombol-utama">
              Ajukan Pinjaman Sekarang
            </RouterLink>
            <a
              class="tombol tombol-garis"
              :href="tautanSimulasi"
              target="_blank"
              rel="noopener"
            >Simulasi Pinjaman</a>
          </div>
          <ul class="hero-fakta">
            <li>Dana cair 1–3 hari kerja</li>
            <li>Tenor hingga 47 bulan</li>
            <li>Jaminan motor &amp; mobil</li>
          </ul>
        </div>
      </div>
    </section>

    <div class="pita pita-layanan">
      <nav class="layanan-cepat" aria-label="Pilihan layanan">
        <RouterLink v-for="l in layananCepat" :key="l.label" :to="l.to" class="segmen">
          <span class="segmen-ikon" aria-hidden="true">
            <svg viewBox="0 0 256 256" fill="currentColor" v-html="l.svg"></svg>
          </span>
          <span class="segmen-teks">
            <strong>{{ l.label }}</strong>
            <span class="segmen-ket">{{ l.ket }}</span>
          </span>
        </RouterLink>
      </nav>
    </div>

    <section class="bagian-layanan" aria-labelledby="judul-layanan">
      <h2 id="judul-layanan">Tiga Layanan, Satu Alur Pengajuan</h2>
      <p class="layanan-sub">
        Dana tunai dengan jaminan BPKB, atau kredit unit baru — pilih sesuai kebutuhan Anda.
      </p>
      <div class="layanan-daftar">
        <section
          v-for="l in penjelasanLayanan"
          :key="l.kunci"
          class="layanan-kartu"
          :aria-labelledby="`layanan-${l.kunci}`"
        >
          <div class="kartu-kepala">
            <span class="kartu-ikon" aria-hidden="true">
              <svg viewBox="0 0 256 256" fill="currentColor" v-html="l.svg"></svg>
            </span>
            <h3 :id="`layanan-${l.kunci}`">{{ l.judul }}</h3>
            <p class="kartu-lead">{{ l.ringkas }}</p>
          </div>
          <div class="kartu-badan">
            <ul class="kartu-poin">
              <li v-for="p in l.poin" :key="p">{{ p }}</li>
            </ul>
            <RouterLink :to="l.to" class="kartu-cta">{{ l.cta }} →</RouterLink>
          </div>
        </section>
      </div>
    </section>

    <div class="pita pita-simulasi">
      <div class="pita-isi">
        <h2 class="judul-pita">Simulasi Angsuran BPKB</h2>
        <div class="panel-simulasi">
          <SimulasiAngsuran />
        </div>
        <RouterLink to="/pembiayaan" class="tautan-pembiayaan">
          Syarat, alur pengajuan, dan detail pembiayaan →
        </RouterLink>
      </div>
    </div>

    <section class="bagian-cara">
      <h2>Cara Mengajukan Pembiayaan</h2>
      <p class="cara-sub">Proses mudah dan cepat</p>
      <ol class="cara-langkah">
        <li v-for="(l, i) in langkahBeranda" :key="l.judul">
          <span class="cara-ikon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              v-html="l.svg"
            ></svg>
          </span>
          <div>
            <span class="cara-nomor">Langkah {{ i + 1 }}</span>
            <h3>{{ l.judul }}</h3>
            <p>{{ l.isi }}</p>
          </div>
        </li>
      </ol>
    </section>

    <form class="kartu-cari" @submit.prevent="cariMobil">
      <h2>Cari mobil impianmu</h2>
      <p class="kartu-cari-sub">Ketik model, merek, atau topik — hasil unit dan artikel langsung tampil.</p>
      <div class="cari">
        <label class="sr-saja" for="cari-mobil">Cari mobil impianmu</label>
        <input
          id="cari-mobil"
          v-model="kataKunci"
          type="search"
          placeholder="Contoh: Avanza, SUV, angsuran"
          autocomplete="off"
          @input="pesanCari = ''"
        />
        <button type="submit" class="tombol tombol-cari">Cari Sekarang</button>
      </div>
      <div class="pilih-unit">
        <span>Atau pilih unit baru:</span>
        <RouterLink
          :to="{ name: 'ajukan', params: { kategori: 'unit_baru', jenis: 'motor' } }"
          class="chip-unit"
        >Motor</RouterLink>
        <RouterLink
          :to="{ name: 'ajukan', params: { kategori: 'unit_baru', jenis: 'mobil' } }"
          class="chip-unit"
        >Mobil</RouterLink>
      </div>

      <p v-if="pesanCari" class="cari-pesan">{{ pesanCari }}</p>
    </form>

    <section class="pita pita-tipe" aria-labelledby="judul-tipe-body">
      <header class="kepala-tipe">
        <div>
          <h2 id="judul-tipe-body">Mobil Populer Berdasarkan Tipe Body</h2>
          <p class="tipe-sub">Pilih tipe body untuk melihat model yang tersedia di katalog.</p>
        </div>
        <RouterLink :to="{ name: 'unit-baru', query: { jenis: 'mobil' } }" class="tautan-tipe">
          Lihat semua mobil →
        </RouterLink>
      </header>

      <ul class="tipe-rel">
        <li v-for="k in KATEGORI_MOBIL" :key="k.key">
          <RouterLink
            :to="{ name: 'unit-baru', query: { jenis: 'mobil', kategori: k.key } }"
            class="tipe-kartu"
          >
            <img
              v-malas="CDN_TIPE_BODY + GAMBAR_TIPE_BODY[k.key]"
              :alt="`Siluet mobil ${k.label}`"
              width="150"
              height="66"
              loading="lazy"
              decoding="async"
            />
            <strong>{{ k.label }}</strong>
          </RouterLink>
        </li>
      </ul>
    </section>

    <PilihUnit
      jenis="mobil"
      judul="Pilih mobil impianmu"
      sub="Mulai dari merek favorit, atau pilih tipe body pada bagian di atas."
      :merek="URUTAN_MEREK"
      :maks-merek="9"
    />

    <UnitPopuler
      jenis="mobil"
      judul="6 Mobil Terpopuler Saat Ini"
      sub="Enam model paling laris di Indonesia. Pilih warna, lalu ajukan unitnya."
      :daftar="MOBIL_POPULER"
    />

    <section class="pita pita-tipe" aria-labelledby="judul-tipe-motor">
      <header class="kepala-tipe">
        <div>
          <h2 id="judul-tipe-motor">Motor Populer Berdasarkan Tipe Motor</h2>
          <p class="tipe-sub">Pilih tipe motor untuk melihat model yang tersedia di katalog.</p>
        </div>
        <RouterLink :to="{ name: 'unit-baru', query: { jenis: 'motor' } }" class="tautan-tipe">
          Lihat semua motor →
        </RouterLink>
      </header>

      <ul class="tipe-rel">
        <li v-for="k in KATEGORI_MOTOR" :key="k.key">
          <RouterLink
            :to="{ name: 'unit-baru', query: { jenis: 'motor', kategori: k.key } }"
            class="tipe-kartu"
          >
            <img
              v-malas="CDN_TIPE_MOTOR + GAMBAR_TIPE_MOTOR[k.key]"
              :alt="`Siluet motor ${k.label}`"
              width="150"
              height="66"
              loading="lazy"
              decoding="async"
            />
            <strong>{{ k.label }}</strong>
          </RouterLink>
        </li>
      </ul>
    </section>

    <PilihUnit
      jenis="motor"
      judul="Pilih motor impianmu"
      sub="Mulai dari tipe favorit di atas, atau langsung pilih mereknya."
      :merek="URUTAN_MEREK_MOTOR"
      :maks-merek="9"
    />

    <UnitPopuler
      jenis="motor"
      judul="6 Motor Terpopuler Saat Ini"
      sub="Skutik favorit harian. Pilih warna, lalu ajukan unitnya."
      :daftar="MOTOR_POPULER"
    />

    <section class="bagian-artikel" aria-labelledby="judul-artikel">
      <header class="kepala-artikel">
        <h2 id="judul-artikel">Artikel terbaru</h2>
        <RouterLink :to="{ name: 'artikel' }" class="tautan-semua-artikel">
          Semua artikel →
        </RouterLink>
      </header>
      <ul class="artikel-terbaru">
        <li v-for="a in artikelTerbaru" :key="a.slug">
          <article class="kartu-tulisan">
            <RouterLink
              v-if="a.gambar"
              :to="{ name: 'artikel-detail', params: { slug: a.slug } }"
              class="gambar-tulisan"
              tabindex="-1"
              aria-hidden="true"
            >
              <img
                v-malas="a.gambar.src"
                :alt="a.gambar.alt"
                width="1200"
                height="800"
                loading="lazy"
              />
            </RouterLink>
            <div class="isi-tulisan">
              <span class="topik-tulisan">{{ a.topik }}</span>
              <h3>
                <RouterLink :to="{ name: 'artikel-detail', params: { slug: a.slug } }">
                  {{ a.judul }}
                </RouterLink>
              </h3>
              <p>{{ a.ringkas }}</p>
              <span class="tanggal-tulisan">{{ a.tanggal }}</span>
            </div>
          </article>
        </li>
      </ul>
    </section>
  </section>
</template>

<style scoped>
.beranda {
  display: block;
}
/* Hanya hero yang ditata saat awal; bagian di bawahnya baru dihitung ketika
   mendekati viewport sehingga render pertama tidak menata seluruh halaman. */
.beranda > :not(.hero):not(.kartu-cari) {
  content-visibility: auto;
  contain-intrinsic-size: auto 720px;
}

/* Pita selebar layar: margin negatif membatalkan padding kontainer. */
.pita {
  --pita: #141414;
  margin-inline: -16px;
  padding-inline: 16px;
  background: var(--pita);
  box-shadow: 0 0 0 100vmax var(--pita);
  clip-path: inset(0 -100vmax);
}

/* Hero gelap dua kolom selebar viewport: teks di kiri, kendaraan di kanan.
   Tingginya satu layar penuh dikurangi tinggi topbar (--hero-topbar), jadi
   seluruh hero terlihat tanpa menggulir. Susunan sama di semua ukuran. */
.hero {
  /* Jarak kiri disamakan dengan .topbar-isi supaya teks hero sejajar logo. */
  --hero-gutter: 20px;
  --hero-lebar: 1000px;
  --hero-topbar: 56px;
  box-sizing: border-box;
  position: relative;
  display: flex;
  align-items: center;
  /* Selebar viewport: `calc(50% - 50vw)` menggeser elemen sehingga tepinya
     menempel batas layar tanpa perlu `transform`. */
  width: 100vw;
  margin-left: calc(50% - 50vw);
  margin-top: -18px;
  margin-bottom: 0;
  padding: 0 0 0 max(var(--hero-gutter), calc((100vw - var(--hero-lebar)) / 2 + var(--hero-gutter)));
  min-height: calc(100vh - var(--hero-topbar));
  min-height: calc(100svh - var(--hero-topbar));
  background: #000;
}
/* Gradasi hitam di sisi kiri agar teks tetap terbaca. Dulu ini `.hero::after`
   yang dicat di atas seluruh ilustrasi sehingga kendaraan ikut tertutup;
   sekarang jadi lapisan tersendiri di antara panel dan kendaraan. */
.hero-tirai {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background: linear-gradient(
    90deg,
    #000 0%,
    #000 34%,
    rgba(0, 0, 0, 0.7) 50%,
    rgba(0, 0, 0, 0) 70%
  );
}
/* Ilustrasi hero dari aset "gaya segar": panel kuning diagonal sebagai latar,
   lalu kendaraan transparan di sisi kanan. Tidak ada latar putih sama sekali. */
.hero-latar {
  position: absolute;
  inset: 0;
  z-index: 1;
  overflow: hidden;
  pointer-events: none;
}
.hero-panel {
  position: absolute;
  inset: 0;
  z-index: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: right center;
}
.hero-panel-dua {
  opacity: 0.5;
}
.hero-kendaraan {
  position: absolute;
  z-index: 2;
  right: 4%;
  bottom: 0;
  display: block;
  /* Lebar pasti supaya tidak bergantung pada tinggi persentase. */
  width: min(52%, 46rem);
  height: auto;
  max-height: 86%;
  object-fit: contain;
  object-position: right bottom;
}
.hero-isi {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 34rem;
  padding-block: 48px;
}
.eyebrow {
  margin: 0 0 10px;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--aksen);
}
.hero-teks h1 {
  margin: 0 0 12px;
  max-width: 20ch;
  font-size: 1.6rem;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: #fff;
}
.hero-copy {
  margin: 0;
  max-width: 46ch;
  font-size: 0.85rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.72);
}
.hero-aksi {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
}
.tombol {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 18px;
  font-family: inherit;
  font-size: 0.84rem;
  font-weight: 700;
  text-decoration: none;
  border: 1px solid transparent;
  border-radius: 7px;
  cursor: pointer;
  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;
}
.tombol-utama {
  color: #141414;
  background: var(--aksen);
}
.tombol-utama:hover {
  background: #ffd633;
}
.tombol-garis {
  color: #fff;
  background: transparent;
  border-color: rgba(255, 255, 255, 0.32);
}
.tombol-garis:hover {
  background: rgba(255, 255, 255, 0.09);
}
.tombol:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}
.hero-fakta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
  margin: 18px 0 0;
  padding: 0;
  list-style: none;
  font-size: 0.73rem;
  color: rgba(255, 255, 255, 0.62);
}
.hero-fakta li {
  display: flex;
  align-items: center;
  gap: 6px;
}
.hero-fakta li::before {
  content: '';
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--aksen);
}

/* Kartu pencarian, tepat di bawah hero: latar hitam dengan aksen kuning. */
.kartu-cari {
  /* Berdiri sendiri di bawah bagian cara mengajukan: kartu hitam beraksen
     kuning, bukan pita selebar layar seperti saat menempel ke hero. */
  margin: 24px 0;
  padding: 20px;
  color: #fff;
  background: #000;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-top: 3px solid var(--aksen);
  border-radius: 12px;
  box-shadow: 0 16px 30px -26px rgba(0, 0, 0, 0.45);
}
/* Spesifisitas dinaikkan agar latar hitam tidak dikalahkan aturan `form`
   global di App.vue (yang memasang background putih). */
form.kartu-cari {
  color: #fff;
  background: #000;
}
.kartu-cari h2 {
  margin: 0 0 4px;
  font-size: 1.05rem;
  color: var(--aksen);
}
.kartu-cari-sub {
  margin: 0 0 14px;
  font-size: 0.77rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.72);
}
.cari {
  display: flex;
  gap: 8px;
}
.cari input {
  flex: 1 1 auto;
  min-width: 0;
  padding: 11px 12px;
  font-family: inherit;
  font-size: 0.84rem;
  color: #fff;
  /* Kolom pencarian putih transparan di atas latar hitam. */
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 7px;
}
.cari input:focus-visible {
  background: rgba(255, 255, 255, 0.2);
  border-color: var(--aksen);
  outline: 2px solid var(--aksen);
  outline-offset: 1px;
}
.cari input::placeholder {
  color: rgba(255, 255, 255, 0.55);
}
.tombol-cari {
  flex: 0 0 auto;
  padding: 11px 16px;
  font-size: 0.82rem;
  color: #141414;
  background: var(--aksen);
  border: 0;
  border-radius: 7px;
}
.tombol-cari:hover {
  background: #ffd633;
}
.pilih-unit {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 14px;
  font-size: 0.74rem;
  color: rgba(255, 255, 255, 0.72);
}
.chip-unit {
  padding: 4px 12px;
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--aksen);
  text-decoration: none;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 999px;
}
.chip-unit:hover {
  background: rgba(255, 255, 255, 0.18);
}
.cari-pesan {
  margin: 10px 0 0;
  font-size: 0.75rem;
  color: #ff9b8f;
}
.cari-pesan a {
  color: var(--aksen-cerah);
  font-weight: 600;
}

/* Strip layanan */
.pita-layanan {
  --pita: #000000;
}
.layanan-cepat {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.segmen {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 9px;
  padding: 20px 6px;
  color: #fff;
  text-align: center;
  text-decoration: none;
  transition: background 0.15s ease;
}
.segmen:hover {
  background: rgba(255, 255, 255, 0.07);
}
.segmen:focus-visible {
  outline: 2px solid #fff;
  outline-offset: -2px;
}
.segmen-ikon {
  display: grid;
  place-items: center;
  color: #fff;
}
.segmen-ikon svg {
  width: 25px;
  height: 25px;
}
.segmen-teks {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.segmen strong {
  font-size: 0.68rem;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}
.segmen-ket {
  display: none;
  font-size: 0.72rem;
  color: rgba(255, 255, 255, 0.64);
}

/* Tiga layanan: kartu putih seragam dengan garis aksen emas di kepala kartu,
   isi terbagi rapi, dan tombol terkunci di dasar supaya tinggi kartu sama. */
.bagian-layanan {
  padding-top: 30px;
  padding-bottom: 26px;
}
.bagian-layanan h2 {
  margin: 0;
  font-size: 1.18rem;
  letter-spacing: -0.01em;
  text-align: center;
  color: #141414;
}
.bagian-layanan h2::after {
  content: '';
  display: block;
  width: 46px;
  height: 3px;
  margin: 10px auto 0;
  background: var(--aksen);
  border-radius: 999px;
}
.layanan-sub {
  max-width: 56ch;
  margin: 14px auto 20px;
  font-size: 0.82rem;
  line-height: 1.6;
  text-align: center;
  color: var(--teks-lembut);
}
.layanan-daftar {
  display: grid;
  gap: 12px;
}
.layanan-kartu {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding: 24px 18px 20px;
  background: #fff;
  border: 1px solid var(--garis);
  border-radius: 16px;
  transition: border-color 0.16s, box-shadow 0.16s, transform 0.16s;
}
.layanan-kartu::before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: 3px;
  background: var(--aksen);
}
.layanan-kartu:hover {
  border-color: #e3c66a;
  box-shadow: 0 14px 24px -20px rgba(0, 0, 0, 0.55);
  transform: translateY(-2px);
}
.kartu-kepala {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}
.kartu-ikon {
  display: inline-grid;
  place-items: center;
  width: 44px;
  height: 44px;
  color: #141414;
  background: var(--aksen-tipis);
  border-radius: 12px;
  box-shadow: inset 0 0 0 1px rgba(245, 196, 0, 0.45);
}
.kartu-ikon svg {
  width: 24px;
  height: 24px;
}
.layanan-kartu h3 {
  margin: 14px 0 0;
  font-size: 1.15rem;
  letter-spacing: -0.015em;
  line-height: 1.25;
  color: #141414;
}
.kartu-lead {
  margin: 6px 0 0;
  font-size: 0.82rem;
  line-height: 1.55;
  color: var(--teks-lembut);
}
.kartu-badan {
  display: flex;
  flex: 1;
  flex-direction: column;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--garis);
}
.kartu-poin {
  display: grid;
  gap: 8px;
  margin: 0 0 18px;
  padding: 0;
  list-style: none;
  font-size: 0.81rem;
  line-height: 1.5;
  color: var(--teks-lembut);
}
.kartu-poin li {
  position: relative;
  padding-left: 18px;
}
.kartu-poin li::before {
  content: '';
  position: absolute;
  top: 0.5em;
  left: 0;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--aksen);
}
.kartu-cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  width: max-content;
  margin-top: auto;
  padding: 10px 18px;
  font-size: 0.8rem;
  font-weight: 700;
  color: #fff;
  background: #141414;
  border-radius: 999px;
  text-decoration: none;
  transition: background 0.16s;
}
.kartu-cta:hover {
  background: #000;
}
.kartu-cta:focus-visible {
  outline: 2px solid var(--aksen);
  outline-offset: 2px;
}

/* Desktop: tiga kartu sejajar, tinggi mengikuti kartu tertinggi. */
@media (min-width: 880px) {
  .layanan-daftar {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
  }
  .layanan-kartu {
    padding: 26px 22px 22px;
  }
  .layanan-kartu h3 {
    font-size: 1.2rem;
  }
  .kartu-lead {
    font-size: 0.84rem;
  }
  .kartu-poin {
    font-size: 0.83rem;
  }
}

/* Band simulasi */
.pita-simulasi {
  --pita: #f6f6f6;
  padding-block: 32px 34px;
}
.judul-pita {
  margin: 0 0 18px;
  font-size: 1.28rem;
  letter-spacing: -0.01em;
  text-align: center;
  color: #141414;
}
/* Kalkulator sudah punya kartu sendiri, jadi band ini tidak membingkai lagi. */
.panel-simulasi {
  max-width: 1000px;
  margin: 0 auto;
}
.panel-simulasi :deep(.intro) {
  max-width: 62ch;
  margin-inline: auto;
  text-align: center;
}
.tautan-pembiayaan {
  display: block;
  width: max-content;
  margin: 14px auto 0;
  font-size: 0.79rem;
  font-weight: 600;
  text-align: center;
  color: #8a6500;
  text-decoration: none;
}
.tautan-pembiayaan:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

/* Mobil populer per tipe body */
.pita-tipe {
  --pita: #f6f6f6;
  padding-block: 28px 30px;
}
.kepala-tipe {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px 16px;
}
.kepala-tipe h2 {
  margin: 0;
  font-size: 1.18rem;
  letter-spacing: -0.01em;
  color: #141414;
}
.tipe-sub {
  margin: 4px 0 0;
  font-size: 0.82rem;
  color: var(--teks-lembut);
}
.tautan-tipe {
  font-size: 0.79rem;
  font-weight: 600;
  color: #8a6500;
  text-decoration: none;
  white-space: nowrap;
}
.tautan-tipe:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
/* Kisi yang pas: semua tipe masuk tanpa guliran mendatar. */
.tipe-rel {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
  gap: 10px;
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
}
.tipe-kartu {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  height: 100%;
  padding: 12px 8px 10px;
  background: #fff;
  border: 1px solid var(--garis);
  border-radius: 10px;
  text-decoration: none;
  scroll-snap-align: start;
  transition: border-color 0.16s, box-shadow 0.16s, transform 0.16s;
}
.tipe-kartu:hover {
  border-color: var(--aksen);
  box-shadow: 0 10px 18px -14px rgba(0, 0, 0, 0.5);
  transform: translateY(-2px);
}
.tipe-kartu img {
  width: 100%;
  max-width: 150px;
  height: auto;
}
.tipe-kartu strong {
  font-size: 0.8rem;
  color: #141414;
}

/* Ponsel: tipe body jadi guliran mendatar tanpa penanda/panah. */
@media (max-width: 699px) {
  .tipe-rel {
    display: flex;
    gap: 8px;
    margin-inline: -16px;
    padding: 2px 16px 4px;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x proximity;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }
  .tipe-rel::-webkit-scrollbar {
    display: none;
  }
  .tipe-rel > li {
    flex: 0 0 112px;
    scroll-snap-align: start;
  }
  .tipe-kartu {
    padding: 10px 6px 9px;
  }
  /* Ponsel & tablet tegak: hero jadi satu kolom — teks selebar layar di atas,
     ilustrasi kendaraan sebagai pita selebar layar di bawahnya. Tinggi layar
     penuh dilepas supaya tidak ada ruang kosong besar di atas judul. */
  .hero {
    display: flex;
    flex-direction: column;
    /* Padding pindah ke .hero-isi agar pita ilustrasi bisa selebar layar. */
    padding: 0;
    min-height: 0;
  }
  .hero-isi {
    order: 1;
    max-width: none;
    /* border-box: lebar 100% sudah termasuk padding, sehingga teks tidak
       meluber 2× gutter keluar layar (hero memusatkan anak flex). */
    box-sizing: border-box;
    padding: 28px var(--hero-gutter) 26px;
  }
  .hero-latar {
    order: 2;
    position: relative;
    inset: auto;
    width: 100%;
    height: clamp(180px, 52vw, 280px);
  }
  /* Gradasi vertikal: hitam di atas menyambung teks, panel kuning di bawah. */
  .hero-tirai {
    background: linear-gradient(
      180deg,
      #000 0%,
      rgba(0, 0, 0, 0.45) 26%,
      rgba(0, 0, 0, 0) 60%
    );
  }
  .hero-kendaraan {
    left: auto;
    right: -2%;
    bottom: 0;
    width: min(92%, 30rem);
    max-height: none;
    object-position: right bottom;
  }
  .hero-teks h1 {
    max-width: 22ch;
    font-size: 1.5rem;
  }
  .hero-copy {
    max-width: 52ch;
    font-size: 0.82rem;
  }
}
@media (max-width: 520px) {
  .tipe-rel {
    margin-inline: -12px;
    padding-inline: 12px;
  }
}

/* Cara mengajukan */
.bagian-cara {
  padding-top: 30px;
}
.bagian-cara h2 {
  margin: 0;
  font-size: 1.18rem;
  letter-spacing: -0.01em;
  color: #141414;
}
.cara-sub {
  margin: 4px 0 18px;
  font-size: 0.82rem;
  color: var(--teks-lembut);
}
.cara-langkah {
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.cara-langkah li {
  display: flex;
  gap: 12px;
  padding: 16px;
  background: #fff;
  border: 1px solid var(--garis);
  border-radius: 10px;
}
.cara-ikon {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 36px;
  height: 36px;
  color: var(--aksen-gelap);
  background: #fff8e1;
  border-radius: 8px;
}
.cara-ikon svg {
  width: 19px;
  height: 19px;
}
.cara-nomor {
  display: block;
  margin-bottom: 5px;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--aksen-gelap);
}
.cara-langkah h3 {
  margin: 0 0 4px;
  font-size: 0.86rem;
  color: #141414;
}
.cara-langkah p {
  margin: 0;
  font-size: 0.79rem;
  line-height: 1.55;
  color: var(--teks-lembut);
}

/* Artikel terbaru */
.bagian-artikel {
  padding-top: 34px;
  padding-bottom: 8px;
}
.kepala-artikel {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px 16px;
}
.kepala-artikel h2 {
  margin: 0;
  font-size: 1.18rem;
  letter-spacing: -0.01em;
  color: #141414;
}
.tautan-semua-artikel {
  display: inline-flex;
  align-items: center;
  min-height: 24px;
  font-size: 0.79rem;
  font-weight: 600;
  color: #8a6500;
  text-decoration: none;
}
.tautan-semua-artikel:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.artikel-terbaru {
  display: grid;
  gap: 12px;
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
}
.kartu-tulisan {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--garis);
  border-radius: 10px;
  transition: border-color 0.16s, box-shadow 0.16s, transform 0.16s;
}
.kartu-tulisan:hover {
  border-color: var(--aksen);
  box-shadow: 0 12px 22px -16px rgba(0, 0, 0, 0.55);
  transform: translateY(-2px);
}
.gambar-tulisan {
  display: block;
  aspect-ratio: 16 / 10;
  background: #ededed;
}
.gambar-tulisan img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.isi-tulisan {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px;
}
.topik-tulisan {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--aksen-gelap);
}
.kartu-tulisan h3 {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.4;
}
.kartu-tulisan h3 a {
  color: #141414;
  text-decoration: none;
}
.kartu-tulisan h3 a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.kartu-tulisan p {
  margin: 0;
  font-size: 0.78rem;
  line-height: 1.55;
  color: var(--teks-lembut);
}
.tanggal-tulisan {
  margin-top: 2px;
  font-size: 0.7rem;
  color: var(--teks-samar);
}

@media (min-width: 700px) {
  .bagian-artikel {
    padding-top: 46px;
  }
  .kepala-artikel h2 {
    font-size: 1.34rem;
  }
  .artikel-terbaru {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
  }
}

@media (max-width: 420px) {
  .cari {
    flex-direction: column;
  }
  .tombol-cari {
    width: 100%;
  }
  /* Label strip dirapatkan agar tiap layanan tetap satu baris. */
  .segmen strong {
    font-size: 0.62rem;
    letter-spacing: 0.05em;
  }
}

@media (min-width: 700px) {
  .segmen {
    padding: 26px 10px;
  }
  .segmen + .segmen {
    box-shadow: inset 1px 0 0 rgba(255, 255, 255, 0.14);
  }
  .segmen strong {
    font-size: 0.76rem;
  }
  .cara-langkah {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

}

/* Desktop: hero dua kolom, band lebih lapang. */
@media (min-width: 880px) {
  .pita {
    margin-inline: -24px;
    padding-inline: 24px;
  }
  /* Kartu pencarian jadi bilah mendatar: judul di kiri, kolom cari di kanan. */
  .kartu-cari {
    display: grid;
    grid-template-columns: minmax(0, 300px) minmax(0, 1fr);
    align-items: start;
    column-gap: 28px;
    padding: 24px;
  }
  .kartu-cari h2 {
    grid-column: 1;
  }
  .kartu-cari-sub {
    grid-column: 1;
    margin-bottom: 0;
  }
  .cari {
    grid-column: 2;
    grid-row: 1;
  }
  .pilih-unit {
    grid-column: 2;
    grid-row: 2;
    margin-top: 10px;
  }
  .cari-pesan {
    grid-column: 2;
    grid-row: 3;
  }
  .pita-simulasi {
    padding-block: 46px 48px;
  }
  .judul-pita {
    margin-bottom: 22px;
    font-size: 1.6rem;
  }
  .pita-tipe {
    padding-block: 44px 46px;
  }
  .kepala-tipe h2 {
    font-size: 1.34rem;
  }
  .bagian-layanan {
    padding-top: 44px;
    padding-bottom: 34px;
  }
  .bagian-layanan h2 {
    font-size: 1.34rem;
  }
  .layanan-sub {
    font-size: 0.86rem;
  }
  .bagian-cara {
    padding-top: 44px;
  }
  .bagian-cara h2 {
    font-size: 1.34rem;
  }
  .cara-langkah {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
  }
  .cara-langkah li {
    flex-direction: column;
    gap: 10px;
    padding: 18px;
  }
}

/* Desktop & tablet: kolom teks lebih lega dan tinggi hero dibatasi agar kartu
   pencarian tetap terlihat tanpa menggulir. Batas bawahnya 700px (bukan 900px)
   supaya iPad/tablet mendapat proporsi yang sama dengan desktop. */
@media (min-width: 700px) {
  .hero {
    --hero-gutter: 24px;
    --hero-lebar: 1120px;
    --hero-topbar: 68px;
    margin-top: -28px;
  }
  .hero-isi {
    padding-block: 64px;
  }
  .hero-teks h1 {
    font-size: 2.3rem;
    line-height: 1.16;
  }
  .hero-copy {
    font-size: 0.94rem;
  }
}

/* Di lebar ini kolom teks mulai menyentuh bagian bergambar, jadi judulnya
   sedikit dirampingkan agar tetap dua baris dan tidak menabrak mobil. */
@media (min-width: 700px) and (max-width: 1119px) {
  .hero-teks h1 {
    font-size: 2.15rem;
  }
}

@media (max-width: 520px) {
  .pita {
    margin-inline: -12px;
    padding-inline: 12px;
  }
  .hero {
    --hero-gutter: 12px;
  }
  .hero-teks h1 {
    font-size: 1.34rem;
  }
  .hero-copy {
    font-size: 0.78rem;
  }
  .hero-aksi {
    margin-top: 16px;
  }
  .hero-aksi .tombol {
    padding: 11px 14px;
    font-size: 0.78rem;
  }
  .hero-panel-dua {
    opacity: 0.35;
  }
}
</style>
