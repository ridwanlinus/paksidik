<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { daftarArtikel } from '../artikel/daftar'
import { saringArtikel } from '../artikel/cari'
import { KATALOG_MOBIL, labelHarga, labelKategori } from '../mobil'
import { KATALOG_MOTOR, labelKategoriMotor } from '../motor'
import { tautanWhatsApp, WA_TAMPILAN } from '../layanan'

const route = useRoute()
const router = useRouter()

// Kueri hidup di URL (?q=) supaya hasil pencarian bisa dibagikan.
const kataKunci = ref(typeof route.query.q === 'string' ? route.query.q : '')

watch(
  () => route.query.q,
  (nilai) => {
    const teks = typeof nilai === 'string' ? nilai : ''
    if (teks !== kataKunci.value) kataKunci.value = teks
  },
)

const kueri = computed(() => kataKunci.value.trim())
const kata = computed(() =>
  kueri.value.toLowerCase().split(/\s+/).filter(Boolean),
)

// Setiap kata kunci harus muncul di merek, model, jenis, atau kategori unit.
function saringUnit(katalog, jenis, labelKategoriUnit) {
  if (!kata.value.length) return []
  return katalog
    .map((m) => ({ ...m, jenis, kategoriLabel: labelKategoriUnit(m.kategori) }))
    .filter((m) => {
      const teks =
        `${m.merek} ${m.model} ${m.jenis} ${m.kategoriLabel} ${m.listrik ? 'listrik' : ''}`.toLowerCase()
      return kata.value.every((k) => teks.includes(k))
    })
}

const unitMobil = computed(() => saringUnit(KATALOG_MOBIL, 'mobil', labelKategori))
const unitMotor = computed(() => saringUnit(KATALOG_MOTOR, 'motor', labelKategoriMotor))
const semuaUnit = computed(() => [...unitMobil.value, ...unitMotor.value])

const semuaArtikel = computed(() =>
  kueri.value ? saringArtikel(daftarArtikel, kueri.value) : [],
)

const BATAS_UNIT = 12
const BATAS_ARTIKEL = 8
const unitTampil = computed(() => semuaUnit.value.slice(0, BATAS_UNIT))
const artikelTampil = computed(() => semuaArtikel.value.slice(0, BATAS_ARTIKEL))
const jumlahHasil = computed(() => semuaUnit.value.length + semuaArtikel.value.length)

// Bila hasil unit hanya satu jenis, katalog dibuka langsung pada tab yang tepat.
const jenisUnit = computed(() => {
  const jenis = new Set(semuaUnit.value.map((u) => u.jenis))
  return jenis.size === 1 ? [...jenis][0] : ''
})

const tautanTanya = computed(() =>
  tautanWhatsApp(
    kueri.value
      ? `Halo, saya mencari "${kueri.value}" di website. Mohon info unit atau pembiayaan yang cocok.`
      : 'Halo, saya ingin bertanya tentang unit baru dan pembiayaan di Gadai Cepat BPKB.',
  ),
)

// Hasil sudah tampil saat mengetik; submit hanya menyimpan kata kunci ke URL.
function cari() {
  router.replace({ name: 'cari', query: kueri.value ? { q: kueri.value } : {} })
}
</script>

<template>
  <section class="cari-halaman">
    <RouterLink to="/" class="kembali">← Beranda</RouterLink>

    <header class="kepala">
      <h1>Cari unit dan artikel</h1>
      <p>Telusuri katalog mobil, motor, dan tulisan kami dalam satu tempat.</p>
    </header>

    <form class="kolom-cari" role="search" @submit.prevent="cari">
      <label class="sr-saja" for="kata-kunci">Kata kunci pencarian</label>
      <input
        id="kata-kunci"
        v-model="kataKunci"
        type="search"
        placeholder="Contoh: Avanza, SUV, motor listrik"
        autocomplete="off"
      />
      <button type="submit">Cari</button>
    </form>

    <p v-if="!kueri" class="petunjuk">
      Ketik merek, model, jenis unit (mobil/motor), atau topik artikel. Contoh:
      <RouterLink :to="{ name: 'cari', query: { q: 'Avanza' } }">Avanza</RouterLink>,
      <RouterLink :to="{ name: 'cari', query: { q: 'SUV' } }">SUV</RouterLink>,
      <RouterLink :to="{ name: 'cari', query: { q: 'angsuran' } }">angsuran</RouterLink>.
    </p>

    <template v-else>
      <p class="ringkasan" aria-live="polite">
        <template v-if="jumlahHasil">{{ jumlahHasil }} hasil untuk “{{ kueri }}”</template>
        <template v-else>Tidak ada hasil untuk “{{ kueri }}”</template>
      </p>

      <section v-if="unitTampil.length" class="grup">
        <header class="grup-kepala">
          <h2>Unit baru <span class="jumlah">{{ semuaUnit.length }}</span></h2>
          <RouterLink
            v-if="semuaUnit.length > BATAS_UNIT"
            :to="{
              name: 'unit-baru',
              query: { cari: kueri, ...(jenisUnit ? { jenis: jenisUnit } : {}) },
            }"
          >
            Lihat semua di katalog →
          </RouterLink>
        </header>
        <ul class="daftar-unit">
          <li v-for="m in unitTampil" :key="`${m.jenis}-${m.merek}-${m.model}`">
            <div class="unit-isi">
              <span class="jenis">{{ m.jenis }}</span>
              <strong>{{ m.merek }} {{ m.model }}</strong>
              <span class="unit-meta">{{ m.kategoriLabel }} · {{ labelHarga(m.harga) }}</span>
            </div>
            <RouterLink
              class="aksi-ajukan"
              :to="{
                name: 'ajukan',
                params: { kategori: 'unit_baru', jenis: m.jenis },
                query: { unit: `${m.merek} ${m.model}` },
              }"
            >Ajukan</RouterLink>
          </li>
        </ul>
      </section>

      <section v-if="artikelTampil.length" class="grup">
        <header class="grup-kepala">
          <h2>Artikel <span class="jumlah">{{ semuaArtikel.length }}</span></h2>
          <RouterLink
            v-if="semuaArtikel.length > BATAS_ARTIKEL"
            :to="{ name: 'artikel', query: { cari: kueri } }"
          >
            Lihat semua di artikel →
          </RouterLink>
        </header>
        <ul class="daftar-artikel">
          <li v-for="a in artikelTampil" :key="a.slug">
            <RouterLink :to="{ name: 'artikel-detail', params: { slug: a.slug } }">
              <span class="artikel-meta">
                <span v-if="a.topik" class="topik">{{ a.topik }}</span>
                <time :datetime="a.iso">{{ a.tanggal }}</time>
              </span>
              <strong>{{ a.judul }}</strong>
              <span class="artikel-ringkas">{{ a.ringkas }}</span>
            </RouterLink>
          </li>
        </ul>
      </section>

      <p v-if="!jumlahHasil" class="kosong">
        Coba kata kunci lain, atau lihat
        <RouterLink :to="{ name: 'unit-baru' }">katalog unit</RouterLink> dan
        <RouterLink :to="{ name: 'artikel' }">semua artikel</RouterLink>.
      </p>
    </template>

    <section class="ajakan">
      <p>Belum menemukan yang cocok? Tim kami bisa bantu cek ketersediaan dan hitung angsurannya.</p>
      <a class="tombol-wa" :href="tautanTanya" target="_blank" rel="noopener">
        Tanya lewat WhatsApp {{ WA_TAMPILAN }}
      </a>
    </section>
  </section>
</template>

<style scoped>
.cari-halaman {
  max-width: 620px;
  margin: 0 auto;
}
.kembali {
  display: inline-block;
  margin-bottom: 10px;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--teks-lembut);
  text-decoration: none;
}
.kembali:hover {
  color: var(--utama-gelap);
}
.kepala h1 {
  margin: 0 0 4px;
  font-size: 1.25rem;
  color: var(--teks);
}
.kepala p {
  margin: 0 0 14px;
  font-size: 0.84rem;
  color: var(--teks-lembut);
}

.kolom-cari {
  display: flex;
  gap: 8px;
}
.kolom-cari input {
  flex: 1 1 auto;
  min-width: 0;
  padding: 12px 14px;
  font-family: inherit;
  font-size: 0.9rem;
  color: var(--teks);
  background: #fff;
  border: 1px solid var(--garis-tegas);
  border-radius: 8px;
}
.kolom-cari input:focus-visible {
  border-color: var(--utama-cerah);
  box-shadow: var(--cincin);
}
.kolom-cari button {
  flex: 0 0 auto;
  padding: 12px 20px;
  font-family: inherit;
  font-size: 0.86rem;
  font-weight: 700;
  color: #141414;
  background: var(--aksen);
  border: 0;
  border-radius: 8px;
}
.kolom-cari button:hover {
  background: var(--aksen-cerah);
}

.petunjuk {
  margin: 12px 0 0;
  font-size: 0.8rem;
  line-height: 1.6;
  color: var(--teks-lembut);
}
.petunjuk a {
  color: var(--utama-cerah);
  font-weight: 600;
}
.ringkasan {
  margin: 16px 0 0;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--teks-lembut);
}

.grup {
  margin-top: 22px;
}
.grup-kepala {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px 12px;
  margin-bottom: 10px;
}
.grup-kepala h2 {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-size: 1rem;
  color: var(--teks);
}
.jumlah {
  padding: 0 8px;
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 1.7;
  color: var(--aksen-gelap);
  background: var(--aksen-tipis);
  border-radius: 999px;
}
.grup-kepala a {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--utama-cerah);
  text-decoration: none;
}
.grup-kepala a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.daftar-unit,
.daftar-artikel {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.daftar-unit li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  background: #fff;
  border: 1px solid var(--garis);
  border-left: 3px solid var(--aksen);
  border-radius: 10px;
}
.unit-isi {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.jenis {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--teks-samar);
}
.daftar-unit strong {
  font-size: 0.92rem;
  color: var(--teks);
}
.unit-meta {
  font-size: 0.76rem;
  color: var(--teks-lembut);
}
.aksi-ajukan {
  flex: 0 0 auto;
  margin-left: auto;
  padding: 8px 14px;
  font-size: 0.78rem;
  font-weight: 700;
  color: #fff;
  text-decoration: none;
  background: var(--utama);
  border-radius: 7px;
  white-space: nowrap;
}
.aksi-ajukan:hover {
  background: var(--utama-gelap);
}

.daftar-artikel a {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 12px 14px;
  color: inherit;
  text-decoration: none;
  background: #fff;
  border: 1px solid var(--garis);
  border-radius: 10px;
}
.daftar-artikel a:hover {
  border-color: var(--utama-cerah);
}
.artikel-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 0.7rem;
  color: var(--teks-samar);
}
.artikel-meta .topik {
  font-weight: 700;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--aksen-gelap);
}
.daftar-artikel strong {
  font-size: 0.9rem;
  line-height: 1.4;
  color: var(--teks);
}
.artikel-ringkas {
  font-size: 0.79rem;
  line-height: 1.5;
  color: var(--teks-lembut);
}

.kosong {
  margin: 16px 0 0;
  padding: 14px;
  font-size: 0.84rem;
  color: var(--teks-lembut);
  background: var(--permukaan-lembut);
  border: 1px dashed var(--garis-tegas);
  border-radius: 10px;
}
.kosong a {
  font-weight: 600;
  color: var(--utama-cerah);
}

.ajakan {
  margin-top: 26px;
  padding: 16px;
  background: var(--permukaan-lembut);
  border-radius: 12px;
}
.ajakan p {
  margin: 0 0 10px;
  font-size: 0.82rem;
  line-height: 1.5;
  color: var(--teks-lembut);
}
.tombol-wa {
  display: inline-block;
  padding: 10px 16px;
  font-size: 0.82rem;
  font-weight: 700;
  color: #fff;
  text-decoration: none;
  background: var(--utama);
  border-radius: 7px;
}
.tombol-wa:hover {
  background: var(--utama-gelap);
}

@media (min-width: 820px) {
  .cari-halaman {
    max-width: 760px;
  }
  .kepala h1 {
    font-size: 1.4rem;
  }
}
</style>
