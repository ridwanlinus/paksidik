<script setup>
import { computed, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { cariArtikel } from '../artikel/daftar'
import SidebarArtikel from '../components/SidebarArtikel.vue'
import { tautanWhatsApp, WA_TAMPILAN } from '../layanan'
import { ASAL_SITUS, NAMA_SITUS, pasangJsonLd, pasangMeta } from '../seo'

// Paragraf tiap artikel dimuat terpisah supaya halaman daftar tetap ringan.
const modul = import.meta.glob('../artikel/isi/*.js')

const route = useRoute()
const artikel = ref(null)
const status = ref('memuat')
const slugAktif = computed(() => String(route.params.slug || ''))

watch(
  () => route.params.slug,
  async (slug) => {
    const meta = cariArtikel(slug)
    const muat = modul[`../artikel/isi/${slug}.js`]
    if (!meta || !muat) {
      artikel.value = null
      status.value = 'tidak-ada'
      pasangMeta({
        judul: 'Artikel tidak ditemukan — Gadai Cepat BPKB',
        kanonikal: `${ASAL_SITUS}/artikel`,
        noindex: true,
      })
      return
    }
    status.value = 'memuat'
    const alamat = `${ASAL_SITUS}/artikel/${slug}`
    pasangMeta({
      judul: `${meta.judul} — Gadai Cepat BPKB`,
      deskripsi: meta.ringkas,
      kanonikal: alamat,
      gambar: meta.gambar?.src,
    })
    pasangJsonLd('ld-artikel', {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: meta.judul,
      description: meta.ringkas,
      datePublished: meta.iso,
      image: meta.gambar?.src,
      inLanguage: 'id-ID',
      mainEntityOfPage: alamat,
      author: { '@type': 'Organization', name: NAMA_SITUS },
      publisher: { '@type': 'Organization', name: NAMA_SITUS, url: ASAL_SITUS },
    })
    const isi = (await muat()).default
    artikel.value = { ...meta, isi: isi.isi }
    status.value = 'siap'
  },
  { immediate: true },
)

onUnmounted(() => {
  document.getElementById('ld-artikel')?.remove()
})

const tautanTanya = tautanWhatsApp(
  'Halo, saya ingin bertanya tentang pinjaman dana tunai BPKB dan unit baru.',
)
</script>

<template>
  <section class="artikel-detail">
    <RouterLink :to="{ name: 'artikel' }" class="kembali">← Semua artikel</RouterLink>

    <div class="tata-letak">
      <div class="utama">
        <article v-if="status === 'siap'">
          <header>
            <p class="topik">
              <span v-if="artikel.topik">{{ artikel.topik }}</span>
              <time :datetime="artikel.iso">{{ artikel.tanggal }}</time>
            </p>
            <h1>{{ artikel.judul }}</h1>
            <p class="ringkas">{{ artikel.ringkas }}</p>
          </header>

          <figure v-if="artikel.gambar" class="gambar-artikel">
            <img
              :src="artikel.gambar.src"
              :alt="artikel.gambar.alt"
              width="1200"
              height="800"
              fetchpriority="high"
              decoding="async"
            />
            <figcaption>
              Foto:
              <a :href="artikel.gambar.kredit.url" target="_blank" rel="noopener nofollow">
                {{ artikel.gambar.kredit.nama }}
              </a>
              / Pexels
            </figcaption>
          </figure>

          <div class="isi-teks">
            <template v-for="(blok, i) in artikel.isi" :key="i">
              <h2 v-if="typeof blok === 'object'" class="subjudul">{{ blok.subjudul }}</h2>
              <p v-else>{{ blok }}</p>
            </template>
          </div>

          <p class="tanya">
            Ada kendaraan yang ingin dijaminkan?
            <a :href="tautanTanya" target="_blank" rel="noopener">Chat WhatsApp {{ WA_TAMPILAN }}</a>
          </p>

          <RouterLink :to="{ name: 'artikel' }" class="ke-daftar">Lihat artikel lainnya</RouterLink>
        </article>

        <p v-else-if="status === 'memuat'" class="ket">Memuat artikel…</p>

        <div v-else class="ket">
          <p>Artikel yang Anda cari tidak ditemukan.</p>
          <RouterLink :to="{ name: 'artikel' }" class="kembali">Kembali ke daftar artikel</RouterLink>
        </div>
      </div>

      <SidebarArtikel :aktif-slug="slugAktif" />
    </div>
  </section>
</template>

<style scoped>
.artikel-detail {
  max-width: 640px;
  margin: 0 auto;
}
.tata-letak {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Desktop: artikel di kiri, sidebar di kanan. */
@media (min-width: 1000px) {
  .artikel-detail {
    max-width: 1000px;
  }
  .tata-letak {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 280px;
    align-items: start;
    gap: 28px;
  }
}
.gambar-artikel {
  margin: 18px 0 22px;
}
.gambar-artikel img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  background: var(--permukaan-lembut);
  border-radius: 14px;
}
.gambar-artikel figcaption {
  margin-top: 6px;
  font-size: 0.72rem;
  color: var(--teks-samar);
}
.gambar-artikel a {
  color: var(--teks-lembut);
  text-decoration: underline;
  text-underline-offset: 2px;
}
.gambar-artikel a:hover {
  color: var(--utama-gelap);
}
.kembali {
  display: inline-block;
  margin-bottom: 14px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--teks-lembut);
  text-decoration: none;
}
.kembali:hover {
  color: var(--utama-gelap);
}
.topik {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 0 0 6px;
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
h1 {
  margin: 0 0 8px;
  font-size: 1.32rem;
  line-height: 1.3;
}
.ringkas {
  margin: 0 0 18px;
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--teks-lembut);
}
.subjudul {
  margin: 26px 0 8px;
  font-size: 1.06rem;
  line-height: 1.35;
  letter-spacing: -0.01em;
  color: var(--teks);
}
.subjudul::before {
  content: '';
  display: block;
  width: 34px;
  height: 3px;
  margin-bottom: 10px;
  border-radius: 999px;
  background: var(--gradien-utama);
}

.isi-teks {
  font-size: 0.95rem;
  line-height: 1.75;
  color: var(--teks);
}
.isi-teks p {
  margin: 0 0 16px;
}
.tanya {
  margin: 22px 0 14px;
  font-size: 0.86rem;
  line-height: 1.6;
  color: var(--teks-lembut);
}
.tanya a {
  font-weight: 600;
  color: var(--utama);
}
.ke-daftar {
  display: inline-block;
  margin-bottom: 10px;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--utama);
  text-decoration: none;
}
.ke-daftar:hover {
  color: var(--utama-gelap);
}
.ket {
  font-size: 0.88rem;
  color: var(--teks-lembut);
}
</style>
