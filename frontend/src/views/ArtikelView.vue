<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { daftarArtikel } from '../artikel/daftar'
import { saringArtikel } from '../artikel/cari'
import { hitungTopik } from '../artikel/topik'
import PencarianArtikel from '../components/PencarianArtikel.vue'
import SidebarArtikel from '../components/SidebarArtikel.vue'
import { tautanWhatsApp, WA_TAMPILAN } from '../layanan'

const route = useRoute()

// Topik bisa difilter lewat ?topik=... (mis. dari sidebar atau tautan luar).
const topikAktif = computed(() => {
  const nilai = route.query.topik
  return typeof nilai === 'string' ? nilai : ''
})

// Pencarian lewat ?cari=... dan bisa digabung dengan filter topik.
const kueriAktif = computed(() =>
  typeof route.query.cari === 'string' ? route.query.cari : '',
)

const daftar = computed(() => {
  const perTopik = topikAktif.value
    ? daftarArtikel.filter((a) => a.topik === topikAktif.value)
    : daftarArtikel
  return saringArtikel(perTopik, kueriAktif.value)
})

// Di layar HP sidebar berada setelah daftar, jadi topik populer ditampilkan di atas.
const chipTopik = computed(() => hitungTopik().slice(0, 8))

// Ajakan di akhir daftar artikel: konsultasi langsung ke WhatsApp.
const tautanTanya = tautanWhatsApp(
  'Halo, saya ingin bertanya tentang pinjaman dana tunai BPKB dan unit baru.',
)
</script>

<template>
  <section class="artikel">
    <RouterLink to="/" class="kembali">← Beranda</RouterLink>

    <header class="kepala">
      <h1>Artikel{{ topikAktif ? ` — ${topikAktif}` : '' }}</h1>
      <p v-if="kueriAktif">
        {{ daftar.length }} hasil untuk “{{ kueriAktif }}”{{ topikAktif ? ` di topik ${topikAktif}` : '' }}.
        <RouterLink
          :to="{ name: 'artikel', query: topikAktif ? { topik: topikAktif } : {} }"
          class="hapus-filter"
        >Hapus pencarian</RouterLink>
      </p>
      <p v-else-if="topikAktif">
        {{ daftar.length }} tulisan bertopik {{ topikAktif }}.
        <RouterLink :to="{ name: 'artikel' }" class="hapus-filter">Tampilkan semua</RouterLink>
      </p>
      <p v-else>
        Cerita, catatan, dan panduan seputar mobil, motor, serta pembiayaan kendaraan.
        {{ daftarArtikel.length }} tulisan, terbaru di atas.
      </p>
    </header>

    <PencarianArtikel class="cari-artikel" :kueri="kueriAktif" />

    <nav class="topik-hp" aria-label="Filter topik artikel">
      <RouterLink
        v-for="t in chipTopik"
        :key="t.nama"
        :to="{ name: 'artikel', query: t.nama === topikAktif ? {} : { topik: t.nama } }"
        :class="{ aktif: t.nama === topikAktif }"
      >
        {{ t.nama }} <span class="jumlah">{{ t.jumlah }}</span>
      </RouterLink>
      <RouterLink v-if="topikAktif" :to="{ name: 'artikel' }" class="semua">Semua</RouterLink>
    </nav>

    <div class="tata-letak">
      <div class="utama">
        <ul class="daftar-artikel">
          <li v-for="a in daftar" :key="a.slug">
            <article class="kartu-artikel">
              <RouterLink
                v-if="a.gambar"
                :to="{ name: 'artikel-detail', params: { slug: a.slug } }"
                class="gambar-kartu"
                tabindex="-1"
                aria-hidden="true"
              >
                <img
                  :src="a.gambar.src"
                  :alt="a.gambar.alt"
                  width="1200"
                  height="800"
                  loading="lazy"
                  decoding="async"
                />
              </RouterLink>
              <div class="isi-kartu">
                <p class="topik">
                  <span v-if="a.topik">{{ a.topik }}</span>
                  <time :datetime="a.iso">{{ a.tanggal }}</time>
                </p>
                <h3>
                  <RouterLink :to="{ name: 'artikel-detail', params: { slug: a.slug } }">
                    {{ a.judul }}
                  </RouterLink>
                </h3>
                <p class="ringkas">{{ a.ringkas }}</p>
                <p v-if="a.gambar" class="kredit-foto">
                  Foto:
                  <a :href="a.gambar.kredit.url" target="_blank" rel="noopener nofollow">
                    {{ a.gambar.kredit.nama }}
                  </a>
                  /
                  <a :href="a.gambar.kredit.url" target="_blank" rel="noopener nofollow">Pexels</a>
                </p>
              </div>
            </article>
          </li>
        </ul>

        <p v-if="!daftar.length" class="kosong">
          Belum ada artikel yang cocok. Coba kata kunci lain atau
          <RouterLink :to="{ name: 'artikel' }">tampilkan semua artikel</RouterLink>.
        </p>

        <p class="tanya">
          Masih ada pertanyaan?
          <a :href="tautanTanya" target="_blank" rel="noopener">Chat WhatsApp {{ WA_TAMPILAN }}</a>
        </p>
      </div>

      <SidebarArtikel :topik-aktif="topikAktif" :tampilkan-pencarian="false" />
    </div>
  </section>
</template>

<style scoped>
.artikel {
  max-width: 620px;
  margin: 0 auto;
}
.kembali {
  display: inline-block;
  margin-bottom: 12px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--teks-lembut);
  text-decoration: none;
}
.kembali:hover {
  color: var(--utama-gelap);
}
.kepala {
  margin-bottom: 16px;
}
.kepala h1 {
  font-size: 1.24rem;
  margin-bottom: 6px;
}
.kepala p {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--teks-lembut);
}
.hapus-filter {
  margin-left: 4px;
  font-weight: 600;
  color: var(--utama);
}
.cari-artikel {
  margin-bottom: 12px;
}
.kosong {
  margin: 0;
  padding: 16px;
  font-size: 0.88rem;
  color: var(--teks-lembut);
  background: var(--permukaan-lembut);
  border: 1px dashed var(--garis-tegas);
  border-radius: 12px;
}
.kosong a {
  font-weight: 600;
  color: var(--utama);
}
.topik-hp {
  display: flex;
  gap: 6px;
  margin: 0 0 14px;
  padding-bottom: 4px;
  overflow-x: auto;
  scrollbar-width: none;
}
.topik-hp::-webkit-scrollbar {
  display: none;
}
.topik-hp a {
  flex: 0 0 auto;
  padding: 5px 10px;
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--teks-lembut);
  text-decoration: none;
  background: var(--permukaan-lembut);
  border: 1px solid var(--garis);
  border-radius: 999px;
}
.topik-hp a.aktif {
  color: var(--utama-gelap);
  background: var(--utama-tipis);
  border-color: var(--utama-cerah);
}
.topik-hp .jumlah {
  font-size: 0.7rem;
  color: var(--teks-samar);
}
.topik-hp .semua {
  color: var(--utama);
}
.tata-letak {
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.daftar-artikel {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.kartu-artikel {
  display: grid;
  grid-template-columns: 128px minmax(0, 1fr);
  align-items: start;
  gap: 12px;
  padding: 12px;
  color: inherit;
  text-decoration: none;
  background: var(--permukaan);
  border: 1px solid var(--garis);
  border-radius: 14px;
  box-shadow: var(--bayang-kartu);
  transition:
    border-color 0.15s ease,
    transform 0.12s ease;
}
.kartu-artikel:hover {
  border-color: var(--utama-cerah);
  transform: translateY(-1px);
}
.gambar-kartu img {
  display: block;
  width: 100%;
  height: 96px;
  object-fit: cover;
  object-position: center;
  background: var(--permukaan-lembut);
  border-radius: 10px;
}
.kartu-artikel h3 {
  margin: 2px 0 5px;
  font-size: 1rem;
  line-height: 1.35;
  color: var(--teks);
}
.kartu-artikel h3 a {
  color: inherit;
  text-decoration: none;
}
.kartu-artikel h3 a:hover {
  color: var(--utama-gelap);
}
.isi-kartu {
  min-width: 0;
}
.kredit-foto {
  margin: 6px 0 0;
  font-size: 0.68rem;
  line-height: 1.3;
  color: var(--teks-samar);
}
.kredit-foto a {
  color: var(--teks-lembut);
  text-decoration: none;
}
.kredit-foto a:hover {
  color: var(--utama-gelap);
  text-decoration: underline;
}
@media (max-width: 520px) {
  .kartu-artikel {
    grid-template-columns: 88px minmax(0, 1fr);
    gap: 10px;
  }
  .gambar-kartu img {
    height: 72px;
  }
}
.topik {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--aksen-gelap);
}
.topik time {
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none;
  color: var(--teks-samar);
}
.ringkas {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--teks-lembut);
}
.tanya {
  margin: 18px 0 0;
  font-size: 0.85rem;
  color: var(--teks-lembut);
}
.tanya a {
  font-weight: 600;
  color: var(--utama);
}

/* Desktop: daftar artikel di kiri, sidebar di kanan. */
@media (min-width: 1000px) {
  .artikel {
    max-width: 1000px;
  }
  .tata-letak {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 280px;
    align-items: start;
    gap: 24px;
  }
  .kepala h1 {
    font-size: 1.5rem;
  }
  .topik-hp {
    display: none;
  }
}
</style>
