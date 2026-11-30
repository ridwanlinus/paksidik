<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { tautanWhatsApp } from '../layanan'
import {
  KATALOG_MOBIL,
  hitungPerKategori,
  hitungPerMerek,
  labelHarga,
  labelKategori,
} from '../mobil'
import { KATALOG_MOTOR, labelKategoriMotor } from '../motor'
import { KATEGORI_MOBIL, KATEGORI_MOTOR, URUTAN_MEREK, URUTAN_MEREK_MOTOR } from '../tipe'
import { CDN_WARNA, hexWarna, warnaUnit } from '../gambar'
import { tipeRem } from '../rem'

const PER_HALAMAN = 12

const route = useRoute()
const router = useRouter()

// Tab awal bisa ditentukan lewat URL, mis. /unit-baru?jenis=motor
const jenisUnit = ref(route.query.jenis === 'motor' ? 'motor' : 'mobil')
// Filter bisa dipilih langsung dari beranda, mis. /unit-baru?jenis=mobil&merek=Toyota
const kategoriAktif = ref(
  typeof route.query.kategori === 'string' ? route.query.kategori : '',
)
const merekAktif = ref(typeof route.query.merek === 'string' ? route.query.merek : '')
// Kata kunci bisa datang dari halaman pencarian, mis. /unit-baru?cari=Avanza
const kataKunci = ref(typeof route.query.cari === 'string' ? route.query.cari : '')
const halaman = ref(1)
const daftarEl = ref(null)

watch(
  () => route.query.cari,
  (nilai) => {
    if (typeof nilai === 'string') kataKunci.value = nilai
  },
)

// Filter merek/jenis juga mengikuti URL saat pengguna menekan tombol kembali.
watch(
  () => [route.query.merek, route.query.kategori],
  ([merek, kategori]) => {
    merekAktif.value = typeof merek === 'string' ? merek : ''
    kategoriAktif.value = typeof kategori === 'string' ? kategori : ''
  },
)

// Sumber data aktif: mobil atau motor.
const sumber = computed(() =>
  jenisUnit.value === 'mobil'
    ? {
        jenis: 'mobil',
        katalog: KATALOG_MOBIL,
        kategori: KATEGORI_MOBIL,
        merek: URUTAN_MEREK,
        labelKategori,
        contoh: 'Contoh: Avanza, Brio',
      }
    : {
        jenis: 'motor',
        katalog: KATALOG_MOTOR,
        kategori: KATEGORI_MOTOR,
        merek: URUTAN_MEREK_MOTOR,
        labelKategori: labelKategoriMotor,
        contoh: 'Contoh: Vario, NMAX',
      },
)

const jumlahKategori = computed(() => hitungPerKategori(sumber.value.katalog))
const jumlahMerek = computed(() => hitungPerMerek(sumber.value.katalog))

function gantiJenis(jenis) {
  if (jenis === jenisUnit.value) return
  jenisUnit.value = jenis
  kategoriAktif.value = ''
  merekAktif.value = ''
  kataKunci.value = ''
  // Simpan pilihan tab di URL agar bisa dibagikan dan tombol kembali tetap tepat.
  const sisa = { ...route.query }
  delete sisa.merek
  delete sisa.kategori
  router.replace({ query: { ...sisa, jenis } })
}

// Foto model beserta pilihan warnanya (gambar diambil dari CDN oto.com).
const warnaAktif = ref({})

function daftarWarna(m) {
  return warnaUnit(m.merek, m.model)
}

function kunciWarna(m) {
  return `${jenisUnit.value}|${m.merek}|${m.model}`
}

function indeksWarna(m) {
  const daftar = daftarWarna(m)
  const pilihan = warnaAktif.value[kunciWarna(m)] ?? 0
  return pilihan < daftar.length ? pilihan : 0
}

function fotoWarna(m) {
  const daftar = daftarWarna(m)
  if (!daftar.length) return null
  const [nama, path] = daftar[indeksWarna(m)]
  return { nama, url: CDN_WARNA + path }
}

function pilihWarna(m, indeks) {
  arahFoto.value = indeks > indeksWarna(m) ? 'geser-maju' : 'geser-mundur'
  warnaAktif.value = { ...warnaAktif.value, [kunciWarna(m)]: indeks }
}

// Geser warna berikutnya/sebelumnya (dipakai ketukan dan usapan di foto).
function geserWarna(m, langkah) {
  const jumlah = daftarWarna(m).length
  if (jumlah < 2) return
  pilihWarna(m, (indeksWarna(m) + langkah + jumlah) % jumlah)
  arahFoto.value = langkah > 0 ? 'geser-maju' : 'geser-mundur'
}

// Ketuk foto = warna berikutnya; usap kiri/kanan = warna berikutnya/sebelumnya.
let titikSentuh = null
let abaikanKetukan = false
const AMBANG_GESER = 34

function mulaiSentuh(e) {
  abaikanKetukan = false
  titikSentuh = { x: e.clientX, y: e.clientY }
}

function selesaiSentuh(e, m) {
  if (!titikSentuh) return
  const dx = e.clientX - titikSentuh.x
  const dy = e.clientY - titikSentuh.y
  titikSentuh = null
  if (Math.abs(dx) > AMBANG_GESER && Math.abs(dx) > Math.abs(dy)) {
    abaikanKetukan = true
    geserWarna(m, dx < 0 ? 1 : -1)
  }
}

function batalSentuh() {
  titikSentuh = null
}

function ketukFoto(m) {
  if (abaikanKetukan) {
    abaikanKetukan = false
    return
  }
  geserWarna(m, 1)
}

// Animasi geser saat gambar warna berganti.
const arahFoto = ref('geser-maju')

// Muat lebih awal gambar warna lain begitu kursor/fokus mendekat, supaya animasi geser
// tidak menampilkan kotak kosong saat gambar baru belum selesai diunduh.
const fotoDimuat = new Set()

function muatFoto(m) {
  for (const [, path] of daftarWarna(m)) {
    if (fotoDimuat.has(path)) continue
    fotoDimuat.add(path)
    new Image().src = CDN_WARNA + path
  }
}

// Tipe pengereman hanya ditampilkan untuk motor.
function statusRem(m) {
  return sumber.value.jenis === 'motor' ? tipeRem(m.merek, m.model) : null
}

function labelHargaEntri(m) {
  if (!m.harga.length) return m.pesanan ? 'Harga sesuai pesanan' : 'Harga menyusul'
  return labelHarga(m.harga) + (m.perkiraan ? ' (perkiraan)' : '')
}

const daftar = computed(() => {
  const kunci = kataKunci.value.trim().toLowerCase()
  return sumber.value.katalog.filter((m) => {
    if (kategoriAktif.value && m.kategori !== kategoriAktif.value) return false
    if (merekAktif.value && m.merek !== merekAktif.value) return false
    if (!kunci) return true
    // Setiap kata harus cocok dengan merek, model, kategori, jenis, atau penanda listrik.
    const teks =
      `${m.merek} ${m.model} ${m.kategori} ${sumber.value.jenis} ${m.listrik ? 'listrik' : ''}`.toLowerCase()
    return kunci.split(/\s+/).every((k) => teks.includes(k))
  })
})

const totalHalaman = computed(() => Math.max(1, Math.ceil(daftar.value.length / PER_HALAMAN)))

const tampil = computed(() => {
  const mulai = (halaman.value - 1) * PER_HALAMAN
  return daftar.value.slice(mulai, mulai + PER_HALAMAN)
})

const nomorAwal = computed(() => (daftar.value.length ? (halaman.value - 1) * PER_HALAMAN + 1 : 0))
const nomorAkhir = computed(() => Math.min(halaman.value * PER_HALAMAN, daftar.value.length))

const adaFilter = computed(
  () => Boolean(kategoriAktif.value || merekAktif.value || kataKunci.value.trim()),
)

watch([kategoriAktif, merekAktif, kataKunci], () => {
  halaman.value = 1
})

function gantiHalaman(baru) {
  halaman.value = Math.min(Math.max(baru, 1), totalHalaman.value)
  daftarEl.value?.scrollIntoView({ block: 'start', behavior: 'smooth' })
}

function resetFilter() {
  kategoriAktif.value = ''
  merekAktif.value = ''
  kataKunci.value = ''
}

function pesanUnit(m) {
  return tautanWhatsApp(
    `Halo, saya ingin menanyakan harga ${m.merek} ${m.model} (${jenisUnit.value}).`,
  )
}

// Unit dan warna yang sedang dipilih ikut dibawa ke formulir pengajuan.
function tautanAjukan(m) {
  const namaWarna = fotoWarna(m)?.nama
  return {
    name: 'ajukan',
    params: { kategori: 'unit_baru', jenis: jenisUnit.value },
    query: {
      unit: `${m.merek} ${m.model}`,
      ...(namaWarna ? { warna: namaWarna } : {}),
    },
  }
}
</script>

<template>
  <section class="unit">
    <h1 class="sr-saja">Katalog unit baru — motor dan mobil</h1>

    <div class="alat">
      <div class="pilih-unit" role="group" aria-label="Pilih jenis unit">
        <button
          type="button"
          :aria-pressed="jenisUnit === 'mobil'"
          @click="gantiJenis('mobil')"
        >
          Mobil <span class="chip-angka">{{ KATALOG_MOBIL.length }}</span>
        </button>
        <button
          type="button"
          :aria-pressed="jenisUnit === 'motor'"
          @click="gantiJenis('motor')"
        >
          Motor <span class="chip-angka">{{ KATALOG_MOTOR.length }}</span>
        </button>
      </div>
    </div>

    <div class="tata-letak">
      <aside class="filter" aria-label="Filter katalog mobil">
        <div class="field">
          <label for="pilih-jenis">Jenis {{ jenisUnit }}</label>
          <select id="pilih-jenis" v-model="kategoriAktif">
            <option value="">Semua jenis ({{ sumber.katalog.length }})</option>
            <option v-for="k in sumber.kategori" :key="k.key" :value="k.key">
              {{ k.label }} ({{ jumlahKategori[k.key] }})
            </option>
          </select>
        </div>

        <div class="field">
          <label for="pilih-merek">Merek</label>
          <select id="pilih-merek" v-model="merekAktif">
            <option value="">Semua merek</option>
            <option v-for="merek in sumber.merek" :key="merek" :value="merek">
              {{ merek }} ({{ jumlahMerek[merek] }})
            </option>
          </select>
        </div>

        <div class="field">
          <label for="cari-mobil">Cari model</label>
          <input
            id="cari-mobil"
            v-model="kataKunci"
            type="search"
            :placeholder="sumber.contoh"
            autocomplete="off"
          />
        </div>

        <button v-if="adaFilter" type="button" class="reset" @click="resetFilter">
          Hapus filter
        </button>
      </aside>

      <div class="isi">
        <div ref="daftarEl" class="jangkar" aria-hidden="true"></div>

        <p v-if="tampil.length" class="petunjuk-foto">
          Ketuk atau geser foto untuk melihat warna lainnya.
        </p>

        <ul v-if="tampil.length" class="grid">
          <li v-for="m in tampil" :key="`${jenisUnit}-${m.merek}-${m.model}`" class="kartu">
            <figure
              class="foto"
              @pointerdown="mulaiSentuh"
              @pointerup="selesaiSentuh($event, m)"
              @pointercancel="batalSentuh"
              @click="ketukFoto(m)"
            >
              <div class="foto-bingkai">
                <Transition :name="arahFoto">
                  <img
                    v-if="fotoWarna(m)"
                    :key="fotoWarna(m).url"
                    :src="fotoWarna(m).url"
                    :alt="`${m.merek} ${m.model} warna ${fotoWarna(m).nama}`"
                    width="360"
                    height="240"
                    loading="lazy"
                    decoding="async"
                  />
                  <span v-else key="kosong" class="foto-kosong">Foto belum tersedia</span>
                </Transition>
              </div>
            </figure>
            <p class="merek">{{ m.merek }}</p>
            <h2>{{ m.model }}</h2>
            <p class="meta">
              {{ sumber.labelKategori(m.kategori) }}<span v-if="m.listrik"> · Listrik</span>
              <span
                v-if="statusRem(m)"
                class="rem"
                :class="`rem-${statusRem(m).kode}`"
              >
                {{ statusRem(m).label }}
              </span>
            </p>
            <div
              v-if="daftarWarna(m).length > 1"
              class="warna"
              @pointerenter="muatFoto(m)"
              @focusin="muatFoto(m)"
            >
              <span class="label-warna">Pilihan warna</span>
              <div class="swatch-baris" role="group" :aria-label="`Pilih warna ${m.merek} ${m.model}`">
                <button
                  v-for="(w, i) in daftarWarna(m)"
                  :key="w[1]"
                  type="button"
                  class="swatch"
                  :class="{ aktif: indeksWarna(m) === i }"
                  :style="{ background: hexWarna(w[0]) }"
                  :aria-pressed="indeksWarna(m) === i"
                  :aria-label="`Warna ${w[0]}`"
                  @click="pilihWarna(m, i)"
                ></button>
              </div>
              <p class="warna-nama">{{ fotoWarna(m)?.nama }}</p>
            </div>
            <p class="harga">{{ labelHargaEntri(m) }}</p>
            <div class="aksi">
              <RouterLink :to="tautanAjukan(m)" class="tombol-utama">
                Ajukan unit ini →
              </RouterLink>
              <a :href="pesanUnit(m)" target="_blank" rel="noopener" class="tombol-wa">
                Tanya harga via WhatsApp
              </a>
            </div>
          </li>
        </ul>

        <div v-else class="kosong" aria-live="polite">
          <p>Belum ada {{ jenisUnit }} yang cocok dengan pilihan Anda.</p>
          <button type="button" class="reset" @click="resetFilter">
            Tampilkan semua {{ jenisUnit }}
          </button>
        </div>

        <nav v-if="totalHalaman > 1" class="halaman" aria-label="Navigasi halaman katalog">
          <button
            type="button"
            class="tombol-halaman"
            :disabled="halaman === 1"
            @click="gantiHalaman(halaman - 1)"
          >
            ← Sebelumnya
          </button>
          <span class="posisi">Halaman {{ halaman }} / {{ totalHalaman }}</span>
          <button
            type="button"
            class="tombol-halaman"
            :disabled="halaman === totalHalaman"
            @click="gantiHalaman(halaman + 1)"
          >
            Berikutnya →
          </button>
        </nav>

        <p v-if="daftar.length" class="hasil" aria-live="polite">
          Menampilkan <strong>{{ nomorAwal }}–{{ nomorAkhir }}</strong> dari
          {{ daftar.length }} model {{ jenisUnit }}
          <template v-if="totalHalaman > 1"> · halaman {{ halaman }} dari {{ totalHalaman }}</template>
        </p>
      </div>
    </div>

    <p class="catatan">
      Harga OTR Jakarta, November 2026 — dapat berubah tanpa pemberitahuan. Sumber: oto.com,
      dilengkapi daftar harga resmi/publikasi otomotif untuk merek yang belum terdaftar di sana.
      Model bertanda “perkiraan” memakai harga kisaran, sedangkan “harga menyusul” atau “sesuai
      pesanan” belum diumumkan resmi. Tipe pengereman motor mengikuti varian yang dipasarkan
      (ABS, Non-ABS, atau keduanya). Foto model dan pilihan warnanya dimuat langsung dari CDN
      oto.com. 12 model per halaman, total {{ KATALOG_MOBIL.length }} mobil dan
      {{ KATALOG_MOTOR.length }} motor.
    </p>
  </section>
</template>

<style scoped>
.unit {
  max-width: 620px;
  margin: 0 auto;
}
.tata-letak {
  display: grid;
  gap: 16px;
  align-items: start;
}
.isi {
  min-width: 0;
}
.jangkar {
  scroll-margin-top: 12px;
}
.alat {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 14px;
}
.pilih-unit {
  display: grid;
  flex: 1 1 200px;
  max-width: 300px;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  padding: 5px;
  background: var(--permukaan-lembut);
  border: 1px solid var(--garis);
  border-radius: 999px;
}
.pilih-unit button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 9px 12px;
  font: inherit;
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--teks-lembut);
  background: transparent;
  border: 0;
  border-radius: 999px;
  cursor: pointer;
}
.pilih-unit button[aria-pressed='true'] {
  color: #fff;
  background: var(--utama);
}
.filter {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px;
  background: var(--permukaan);
  border: 1px solid var(--garis);
  border-radius: 16px;
  box-shadow: var(--bayang-kartu);
}
.chip-angka {
  font-size: 0.75rem;
  font-weight: 700;
}
.field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.field label {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--teks-lembut);
}
.field input,
.field select {
  width: 100%;
  padding: 9px 11px;
  font: inherit;
  font-size: 0.86rem;
  color: var(--teks);
  background: var(--permukaan-lembut);
  border: 1px solid var(--garis-tegas);
  border-radius: 10px;
}
.field input:focus-visible,
.field select:focus-visible {
  border-color: var(--utama);
  box-shadow: none;
}
/* Tanpa ring outline sama sekali, termasuk ring bawaan browser saat diketuk. */
.unit :is(a, button, input, select):focus,
.unit :is(a, button, input, select):focus-visible {
  outline: none;
}
.hasil {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 12px 0 0;
  font-size: 0.82rem;
  color: var(--teks-lembut);
}
.hasil strong {
  color: var(--teks);
}
.reset {
  padding: 0;
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--utama);
  background: none;
  border: 0;
  text-decoration: underline;
  cursor: pointer;
}
.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
/* Gaya kartu mengikuti kartu "Terpopuler" di beranda: foto 3:2 utuh di atas
   latar putih, label emas kecil, swatch ringkas, satu tombol emas. */
.kartu {
  display: flex;
  flex-direction: column;
  padding: 12px;
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--garis);
  border-radius: 12px;
  box-shadow: none;
  transition: border-color 0.16s, box-shadow 0.16s, transform 0.16s;
}
.kartu:hover {
  border-color: var(--aksen);
  box-shadow: 0 12px 22px -16px rgba(0, 0, 0, 0.5);
  transform: translateY(-2px);
}
.foto {
  position: relative;
  aspect-ratio: 3 / 2;
  margin: -12px -12px 8px;
  overflow: hidden;
  background: #fff;
  cursor: pointer;
  touch-action: pan-y;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
}
.foto:focus-visible {
  outline: 2px solid #8a6500;
  outline-offset: -2px;
}
.petunjuk-foto {
  display: none;
  margin: 0 0 8px;
  font-size: 0.74rem;
  color: var(--teks-lembut);
}
.foto-bingkai {
  position: absolute;
  inset: 0;
}
.foto img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 6px;
  box-sizing: border-box;
  object-fit: contain;
  display: block;
}
.foto-kosong {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font-size: 0.78rem;
  color: var(--teks-samar);
}
.geser-maju-enter-active,
.geser-maju-leave-active,
.geser-mundur-enter-active,
.geser-mundur-leave-active {
  transition:
    transform 0.26s ease,
    opacity 0.26s ease;
}
.geser-maju-enter-from {
  opacity: 0;
  transform: translateX(26%);
}
.geser-maju-leave-to {
  opacity: 0;
  transform: translateX(-26%);
}
.geser-mundur-enter-from {
  opacity: 0;
  transform: translateX(-26%);
}
.geser-mundur-leave-to {
  opacity: 0;
  transform: translateX(26%);
}
@media (prefers-reduced-motion: reduce) {
  .geser-maju-enter-active,
  .geser-maju-leave-active,
  .geser-mundur-enter-active,
  .geser-mundur-leave-active {
    transition: none;
  }
}
.warna {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 5px;
  margin: 8px 0 0;
}
.label-warna {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--teks-samar);
  line-height: 1;
}
.swatch-baris {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.swatch {
  width: 18px;
  height: 18px;
  padding: 0;
  border: 1px solid rgba(0, 0, 0, 0.22);
  border-radius: 50%;
  cursor: pointer;
  transition: box-shadow 0.15s, transform 0.15s;
}
.swatch:hover {
  transform: scale(1.08);
}
.swatch.aktif {
  box-shadow: 0 0 0 2px #fff, 0 0 0 4px var(--aksen);
}
.warna-nama {
  margin: 0;
  font-size: 0.68rem;
  color: var(--teks-lembut);
}
.merek {
  margin: 0 0 2px;
  font-size: 0.64rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--aksen-gelap);
}
.kartu h2 {
  margin: 0 0 3px;
  font-size: 0.88rem;
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: #141414;
}
.meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin: 0;
  font-size: 0.76rem;
  color: var(--teks-lembut);
}
.rem {
  padding: 1px 7px;
  font-size: 0.68rem;
  font-weight: 700;
  line-height: 1.5;
  white-space: nowrap;
  color: var(--teks-lembut);
  background: var(--permukaan-lembut);
  border: 1px solid var(--garis);
  border-radius: 999px;
}
.rem-abs,
.rem-keduanya {
  color: var(--utama-gelap);
  background: var(--utama-tipis);
  border-color: var(--utama);
}
.harga {
  margin: 8px 0 8px;
  padding-top: 8px;
  border-top: 1px solid var(--garis);
  font-size: 0.76rem;
  font-weight: 700;
  color: #141414;
}
.aksi {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: auto;
}
.halaman {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 14px;
  padding: 10px 12px;
  background: var(--permukaan);
  border: 1px solid var(--garis);
  border-radius: 12px;
}
.tombol-halaman {
  padding: 7px 12px;
  font: inherit;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--utama);
  background: var(--permukaan-lembut);
  border: 1px solid var(--garis-tegas);
  border-radius: 999px;
  cursor: pointer;
}
.tombol-halaman:hover:not(:disabled) {
  border-color: var(--utama);
}
.tombol-halaman:disabled {
  color: var(--teks-samar);
  cursor: not-allowed;
  opacity: 0.7;
}
.posisi {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--teks-lembut);
}
.tombol-utama {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 10px;
  font-size: 0.74rem;
  font-weight: 700;
  color: #141414;
  text-align: center;
  text-decoration: none;
  background: var(--aksen);
  border-radius: 7px;
  transition: background 0.15s;
}
.tombol-utama:hover {
  background: var(--aksen-cerah);
}
/* Tanya harga tetap ada, tapi jadi tautan kecil di bawah tombol utama. */
.tombol-wa {
  padding: 2px 0;
  font-size: 0.72rem;
  font-weight: 600;
  text-align: center;
  text-decoration: none;
  color: var(--utama);
}
.tombol-wa:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.kosong {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: 18px;
  background: var(--permukaan);
  border: 1px dashed var(--garis-tegas);
  border-radius: 14px;
  font-size: 0.86rem;
  color: var(--teks-lembut);
}
.kosong p {
  margin: 0;
}
.catatan {
  margin: 14px 0 0;
  font-size: 0.78rem;
  line-height: 1.5;
  color: var(--teks-lembut);
}
@media (min-width: 700px) {
  .unit {
    max-width: 1040px;
  }
  .grid {
    gap: 12px;
  }
  .kartu h2 {
    font-size: 0.96rem;
  }
  .harga {
    font-size: 0.82rem;
  }
  .swatch {
    width: 20px;
    height: 20px;
  }
  .tombol-utama {
    padding: 9px 10px;
    font-size: 0.78rem;
  }
  .tombol-wa {
    font-size: 0.74rem;
  }
}

/* Desktop: filter jadi kolom kiri yang menempel saat halaman digulir. */
@media (min-width: 860px) {
  .unit {
    max-width: 1120px;
  }
  .tata-letak {
    grid-template-columns: 244px minmax(0, 1fr);
    gap: 22px;
  }
  .filter {
    position: sticky;
    top: 12px;
  }
  .pilih-unit {
    max-width: 300px;
  }
}

@media (max-width: 520px) {
  .alat {
    flex-direction: column;
    align-items: stretch;
  }
  /* Di mobile toggle jadi pil ringkas selebar layar, bukan kotak tinggi. */
  .pilih-unit {
    flex: 0 0 auto;
    width: auto;
    max-width: none;
    padding: 4px;
  }
  .pilih-unit button {
    padding: 7px 10px;
    font-size: 0.8rem;
  }
  .pilih-unit .chip-angka {
    font-size: 0.68rem;
  }
  .petunjuk-foto {
    display: block;
  }
  /* Dua kolom di mobile: kartu dirapatkan agar isinya tetap muat. */
  .kartu {
    padding: 10px;
    border-radius: 12px;
  }
  .foto {
    margin: -10px -10px 8px;
  }
  .kartu h2 {
    font-size: 0.86rem;
  }
  .meta {
    font-size: 0.7rem;
  }
  .harga {
    margin: 6px 0 7px;
    padding-top: 6px;
    font-size: 0.73rem;
  }
  .warna {
    gap: 5px;
    margin-top: 6px;
  }
  /* Titik warna lebih kecil di mobile, tapi area ketuk tetap 26 px. */
  .swatch-baris {
    gap: 8px;
  }
  .swatch {
    position: relative;
    width: 17px;
    height: 17px;
  }
  .swatch::after {
    content: '';
    position: absolute;
    inset: -4px;
  }
  .warna-nama {
    font-size: 0.66rem;
  }
  .tombol-utama {
    padding: 8px 6px;
    font-size: 0.7rem;
  }
  .tombol-wa {
    font-size: 0.68rem;
  }
}
</style>
