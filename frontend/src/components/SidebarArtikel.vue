<script setup>
import { computed } from 'vue'
import { daftarArtikel } from '../artikel/daftar'
import { hitungTopik } from '../artikel/topik'
import { tautanWhatsApp, WA_TAMPILAN } from '../layanan'
import PencarianArtikel from './PencarianArtikel.vue'

const props = defineProps({
  // Slug yang sedang dibuka, supaya tidak muncul lagi di daftar "terbaru".
  aktifSlug: { type: String, default: '' },
  // Topik yang sedang difilter di halaman daftar.
  topikAktif: { type: String, default: '' },
  // Halaman daftar sudah punya kotak pencarian sendiri di atas daftar.
  tampilkanPencarian: { type: Boolean, default: true },
})

const topik = computed(hitungTopik)

// Topik berisi satu artikel dilipat supaya sidebar tidak penuh chip.
const topikUtama = computed(() => topik.value.filter((t) => t.jumlah > 1))
const topikSisa = computed(() => topik.value.filter((t) => t.jumlah === 1))

const terbaru = computed(() =>
  daftarArtikel.filter((a) => a.slug !== props.aktifSlug).slice(0, 5),
)

const tautanTanya = tautanWhatsApp(
  'Halo, saya ingin bertanya tentang pinjaman dana tunai BPKB dan unit baru.',
)
</script>

<template>
  <aside class="sidebar" aria-label="Navigasi artikel">
    <section v-if="tampilkanPencarian" class="kotak">
      <h2>Cari artikel</h2>
      <PencarianArtikel />
    </section>

    <section class="kotak">
      <h2>Topik</h2>
      <ul class="daftar-topik">
        <li v-for="t in topikUtama" :key="t.nama">
          <RouterLink
            :to="{ name: 'artikel', query: t.nama === topikAktif ? {} : { topik: t.nama } }"
            :class="{ aktif: t.nama === topikAktif }"
            :aria-current="t.nama === topikAktif ? 'true' : undefined"
          >
            <span>{{ t.nama }}</span>
            <span class="jumlah">{{ t.jumlah }}</span>
          </RouterLink>
        </li>
      </ul>

      <details v-if="topikSisa.length" class="topik-lain">
        <summary>Topik lain ({{ topikSisa.length }})</summary>
        <ul class="daftar-topik">
          <li v-for="t in topikSisa" :key="t.nama">
            <RouterLink
              :to="{ name: 'artikel', query: t.nama === topikAktif ? {} : { topik: t.nama } }"
              :class="{ aktif: t.nama === topikAktif }"
              :aria-current="t.nama === topikAktif ? 'true' : undefined"
            >
              <span>{{ t.nama }}</span>
              <span class="jumlah">{{ t.jumlah }}</span>
            </RouterLink>
          </li>
        </ul>
      </details>
    </section>

    <section class="kotak">
      <h2>Artikel terbaru</h2>
      <ul class="daftar-terbaru">
        <li v-for="a in terbaru" :key="a.slug">
          <RouterLink :to="{ name: 'artikel-detail', params: { slug: a.slug } }">
            <span class="judul">{{ a.judul }}</span>
            <time :datetime="a.iso">{{ a.tanggal }}</time>
          </RouterLink>
        </li>
      </ul>
    </section>

    <section class="kotak kotak-ajakan">
      <h2>Butuh dana tunai?</h2>
      <p>Gadaikan BPKB motor atau mobil, dana cair 1-3 hari kerja.</p>
      <RouterLink to="/layanan" class="tombol">Ajukan pinjaman</RouterLink>
      <a :href="tautanTanya" target="_blank" rel="noopener" class="tautan-wa">
        Tanya lewat WhatsApp {{ WA_TAMPILAN }}
      </a>
    </section>
  </aside>
</template>

<style scoped>
/* Sidebar sempit: tombol cari turun ke bawah agar kolom isian tidak terpotong. */
.sidebar :deep(.cari .kolom) {
  flex-wrap: wrap;
}
.sidebar :deep(.cari input) {
  flex: 1 1 100%;
}
.sidebar :deep(.cari .tombol-cari) {
  flex: 1 1 100%;
}
.sidebar {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.kotak {
  padding: 14px 16px;
  background: var(--permukaan);
  border: 1px solid var(--garis);
  border-radius: 14px;
  box-shadow: var(--bayang-kartu);
}

.kotak h2 {
  margin: 0 0 10px;
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--teks-samar);
}

.daftar-topik {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.daftar-topik a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--teks-lembut);
  text-decoration: none;
  background: var(--permukaan-lembut);
  border: 1px solid var(--garis);
  border-radius: 999px;
  transition:
    border-color 0.15s ease,
    color 0.15s ease,
    background 0.15s ease;
}

.daftar-topik a:hover {
  color: var(--utama-gelap);
  border-color: var(--utama-cerah);
}

.daftar-topik a.aktif {
  color: var(--utama-gelap);
  background: var(--utama-tipis);
  border-color: var(--utama-cerah);
}

.topik-lain {
  margin-top: 10px;
}

.topik-lain summary {
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--utama);
  cursor: pointer;
}

.topik-lain[open] summary {
  margin-bottom: 8px;
}

.jumlah {
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--teks-samar);
}

.daftar-terbaru {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.daftar-terbaru a {
  display: flex;
  flex-direction: column;
  gap: 3px;
  color: inherit;
  text-decoration: none;
}

.daftar-terbaru .judul {
  font-size: 0.86rem;
  font-weight: 600;
  line-height: 1.4;
  color: var(--teks);
}

.daftar-terbaru a:hover .judul {
  color: var(--utama-gelap);
  text-decoration: underline;
}

.daftar-terbaru time {
  font-size: 0.72rem;
  color: var(--teks-samar);
}

.kotak-ajakan {
  background: var(--gradien-gelap);
  border-color: transparent;
  color: #ffffff;
}

.kotak-ajakan h2 {
  color: rgba(255, 255, 255, 0.72);
}

.kotak-ajakan p {
  margin: 0 0 12px;
  font-size: 0.82rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.85);
}

.tombol {
  display: block;
  padding: 10px 14px;
  font-size: 0.82rem;
  font-weight: 700;
  text-align: center;
  text-decoration: none;
  color: #141414;
  background: var(--aksen);
  border-radius: 10px;
}

.tombol:hover {
  background: var(--aksen-cerah);
}

.tautan-wa {
  display: block;
  margin-top: 10px;
  font-size: 0.75rem;
  text-align: center;
  color: rgba(255, 255, 255, 0.8);
}

.tautan-wa:hover {
  color: #fff;
}

/* Desktop: sidebar menempel saat artikel digulir. */
@media (min-width: 1000px) {
  .sidebar {
    position: sticky;
    top: 18px;
  }
}
</style>
