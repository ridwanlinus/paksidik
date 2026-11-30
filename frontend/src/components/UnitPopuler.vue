<script setup>
import { reactive, ref } from 'vue'
import { CDN_FOTO_WARNA, hexWarna, labelHarga } from '../populer'

// Bagian "… Terpopuler Saat Ini": enam unit pilihan, masing-masing bisa
// berganti foto sesuai warna yang dipilih sebelum mengajukan pembiayaan.
const props = defineProps({
  jenis: { type: String, default: 'mobil' },
  judul: { type: String, required: true },
  sub: { type: String, default: '' },
  daftar: { type: Array, default: () => [] },
})

// Indeks warna terpilih per unit, dikunci merek|model.
const warnaAktif = reactive({})

// Arah animasi geser foto terakhir ('kiri' atau 'kanan').
const arah = ref('kiri')

const kunci = (u) => `${u.merek}|${u.model}`
const warnaTerpilih = (u) => u.warna[warnaAktif[kunci(u)] ?? 0]
const foto = (u) => CDN_FOTO_WARNA + warnaTerpilih(u)[1]

function pilihWarna(u, i) {
  const lama = warnaAktif[kunci(u)] ?? 0
  arah.value = i > lama ? 'kiri' : 'kanan'
  warnaAktif[kunci(u)] = i
}

// Ganti warna lewat klik foto (maju) atau geser (kiri/kanan).
function gantiWarna(u, langkah) {
  const jumlah = u.warna.length
  const sekarang = warnaAktif[kunci(u)] ?? 0
  arah.value = langkah > 0 ? 'kiri' : 'kanan'
  warnaAktif[kunci(u)] = (sekarang + langkah + jumlah) % jumlah
}

const sentuh = { x: 0, y: 0 }
let abaikanKlik = false

function mulaiGeser(e) {
  const t = e.touches[0]
  sentuh.x = t.clientX
  sentuh.y = t.clientY
}

function akhiriGeser(u, e) {
  const t = e.changedTouches[0]
  const dx = t.clientX - sentuh.x
  const dy = t.clientY - sentuh.y
  // Geser mendatar yang cukup jauh: pindah warna, lalu tahan klik susulan.
  if (Math.abs(dx) > 32 && Math.abs(dx) > Math.abs(dy)) {
    gantiWarna(u, dx < 0 ? 1 : -1)
    abaikanKlik = true
    setTimeout(() => {
      abaikanKlik = false
    }, 320)
  }
}

function klikFoto(u) {
  if (abaikanKlik) return
  gantiWarna(u, 1)
}

const tautanAjukan = (u) => ({
  name: 'ajukan',
  params: { kategori: 'unit_baru', jenis: props.jenis },
  query: { unit: `${u.merek} ${u.model}`, warna: warnaTerpilih(u)[0] },
})
</script>

<template>
  <section class="bagian-populer" :aria-labelledby="`populer-${jenis}`">
    <header class="kepala-populer">
      <div>
        <h2 :id="`populer-${jenis}`">{{ judul }}</h2>
        <p v-if="sub" class="sub-populer">{{ sub }}</p>
      </div>
      <RouterLink :to="{ name: 'unit-baru', query: { jenis } }" class="tautan-populer">
        Lihat semua {{ jenis }} →
      </RouterLink>
    </header>

    <ul class="populer-kisi">
      <li v-for="(u, i) in daftar" :key="kunci(u)">
        <article class="populer-kartu">
          <button
            type="button"
            class="populer-foto"
            :aria-label="`#${i + 1} Terlaris — ganti warna ${u.merek} ${u.model} (sekarang ${warnaTerpilih(u)[0]})`"
            @click="klikFoto(u)"
            @touchstart.passive="mulaiGeser"
            @touchend="akhiriGeser(u, $event)"
          >
            <Transition :name="`foto-${arah}`">
              <img
                :key="warnaTerpilih(u)[1]"
                v-malas="foto(u)"
                :alt="`${u.merek} ${u.model} warna ${warnaTerpilih(u)[0]}`"
                loading="lazy"
                decoding="async"
              />
            </Transition>
            <span class="lencana">#{{ i + 1 }} Terlaris</span>
          </button>

          <div class="populer-isi">
            <p class="populer-merek">{{ u.merek }}</p>
            <h3>{{ u.model }}</h3>
            <p class="populer-meta">{{ u.kategori }} · {{ labelHarga(u.harga) }}</p>

            <div class="pilih-warna">
              <span class="label-warna">Pilihan warna</span>
              <ul class="daftar-warna">
                <li v-for="(w, wi) in u.warna" :key="w[1]">
                  <button
                    type="button"
                    class="tombol-warna"
                    :class="{ aktif: (warnaAktif[kunci(u)] ?? 0) === wi }"
                    :style="{ '--swatch': hexWarna(w[0]) }"
                    :aria-label="`Warna ${w[0]}`"
                    :aria-pressed="(warnaAktif[kunci(u)] ?? 0) === wi"
                    :title="w[0]"
                    @click="pilihWarna(u, wi)"
                  />
                </li>
              </ul>
              <span class="nama-warna">{{ warnaTerpilih(u)[0] }}</span>
            </div>

            <RouterLink :to="tautanAjukan(u)" class="tombol-ajukan">
              Ajukan unit ini →
            </RouterLink>
          </div>
        </article>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.bagian-populer {
  padding-top: 30px;
}
.kepala-populer {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px 16px;
}
.kepala-populer h2 {
  margin: 0;
  font-size: 1.18rem;
  letter-spacing: -0.01em;
  color: #141414;
}
.sub-populer {
  margin: 4px 0 0;
  font-size: 0.82rem;
  color: var(--teks-lembut);
}
.tautan-populer {
  font-size: 0.79rem;
  font-weight: 600;
  color: #8a6500;
  text-decoration: none;
  white-space: nowrap;
}
.tautan-populer:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.populer-kisi {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
}
.populer-kartu {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--garis);
  border-radius: 12px;
  transition: border-color 0.16s, box-shadow 0.16s, transform 0.16s;
}
.populer-kartu:hover {
  border-color: var(--aksen);
  box-shadow: 0 12px 22px -16px rgba(0, 0, 0, 0.5);
  transform: translateY(-2px);
}
/* Foto asli 3:2 dari CDN: pakai rasio yang sama dan object-fit contain agar
   kendaraan tidak terpotong. Klik atau geser foto untuk ganti warna. */
.populer-foto {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 3 / 2;
  padding: 0;
  overflow: hidden;
  background: #fff;
  border: 0;
  cursor: pointer;
  touch-action: pan-y;
  -webkit-tap-highlight-color: transparent;
}
.populer-foto:focus-visible {
  outline: 2px solid #8a6500;
  outline-offset: -2px;
}
.populer-foto img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 6px;
  box-sizing: border-box;
  object-fit: contain;
}

/* Efek geser saat warna berganti (arah sesuai klik/geser). */
.foto-kiri-enter-active,
.foto-kiri-leave-active,
.foto-kanan-enter-active,
.foto-kanan-leave-active {
  transition: transform 0.26s ease, opacity 0.26s ease;
}
.foto-kiri-enter-from {
  transform: translateX(22%);
  opacity: 0;
}
.foto-kiri-leave-to {
  transform: translateX(-22%);
  opacity: 0;
}
.foto-kanan-enter-from {
  transform: translateX(-22%);
  opacity: 0;
}
.foto-kanan-leave-to {
  transform: translateX(22%);
  opacity: 0;
}
.lencana {
  position: absolute;
  top: 8px;
  left: 8px;
  padding: 3px 8px;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #fff;
  background: rgba(0, 0, 0, 0.86);
  border-radius: 999px;
}
.populer-isi {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1 1 auto;
  padding: 10px 12px 12px;
}
.populer-merek {
  margin: 0;
  font-size: 0.64rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--aksen-gelap);
}
.populer-isi h3 {
  margin: 0;
  font-size: 0.86rem;
  line-height: 1.3;
  color: #141414;
}
.populer-meta {
  margin: 2px 0 0;
  font-size: 0.72rem;
  color: var(--teks-lembut);
}

.pilih-warna {
  margin-top: 10px;
  margin-bottom: 10px;
}
.label-warna {
  display: block;
  margin-bottom: 6px;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--teks-samar);
}
.daftar-warna {
  display: flex;
  flex-wrap: wrap;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}
/* Area ketuk 24 px agar lolos pedoman target sentuh; titik warnanya sendiri
   digambar oleh ::before supaya tetap ringkas secara visual. */
.tombol-warna {
  position: relative;
  display: block;
  width: 24px;
  height: 24px;
  padding: 0;
  background: none;
  border: 0;
  border-radius: 50%;
  cursor: pointer;
}
.tombol-warna::before {
  content: '';
  position: absolute;
  inset: 3px;
  background: var(--swatch);
  border: 1px solid rgba(0, 0, 0, 0.22);
  border-radius: 50%;
  transition: box-shadow 0.15s, transform 0.15s;
}
.tombol-warna:hover::before {
  transform: scale(1.08);
}
.tombol-warna.aktif::before {
  box-shadow: 0 0 0 2px #fff, 0 0 0 4px var(--aksen);
}
.tombol-warna:focus-visible {
  outline: 2px solid #8a6500;
  outline-offset: 1px;
}
.nama-warna {
  display: block;
  margin-top: 5px;
  font-size: 0.67rem;
  color: var(--teks-lembut);
}
.tombol-ajukan {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: auto;
  padding: 7px 10px;
  font-size: 0.73rem;
  font-weight: 700;
  color: #141414;
  text-decoration: none;
  background: var(--aksen);
  border-radius: 7px;
  transition: background 0.15s;
}
.tombol-ajukan:hover {
  background: var(--aksen-cerah);
}
.tombol-ajukan:focus-visible {
  outline: 2px solid #141414;
  outline-offset: 2px;
}

@media (min-width: 700px) {
  .bagian-populer {
    padding-top: 44px;
  }
  .kepala-populer h2 {
    font-size: 1.34rem;
  }
  .populer-kisi {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
  }
  .populer-isi h3 {
    font-size: 0.94rem;
  }
  .populer-meta {
    font-size: 0.76rem;
  }
  .nama-warna {
    font-size: 0.71rem;
  }
  .tombol-ajukan {
    padding: 9px 12px;
    font-size: 0.78rem;
  }
}

/* Satu baris untuk enam unit: kartu kecil tanpa guliran. */
@media (min-width: 880px) {
  .populer-kisi {
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 10px;
  }
  .populer-isi {
    padding: 9px 10px 10px;
  }
  .populer-isi h3 {
    font-size: 0.84rem;
  }
  .populer-meta {
    font-size: 0.7rem;
  }
  .label-warna {
    margin-bottom: 5px;
    font-size: 0.6rem;
  }
  .nama-warna {
    font-size: 0.64rem;
  }
  .tombol-ajukan {
    padding: 7px 6px;
    font-size: 0.68rem;
  }
  .lencana {
    padding: 2px 6px;
    font-size: 0.56rem;
  }
}
</style>
