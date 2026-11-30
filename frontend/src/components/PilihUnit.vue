<script setup>
import { computed } from 'vue'

// Bagian "Pilih mobil/motor impianmu": kisi logo merek dan kartu jenis
// kendaraan. Semua tautan membawa filter ke halaman unit baru.
const props = defineProps({
  jenis: { type: String, default: 'mobil' },
  judul: { type: String, required: true },
  sub: { type: String, default: '' },
  merek: { type: Array, default: () => [] },
  // Batasi jumlah logo yang tampil; 0 berarti tampilkan semua.
  maksMerek: { type: Number, default: 0 },
})

const merekTampil = computed(() =>
  props.maksMerek > 0 ? props.merek.slice(0, props.maksMerek) : props.merek,
)

// Logo merek asli, tersimpan di public/merek/ (tanpa hotlink ke situs lain).
const BERKAS_LOGO = {
  BMW: 'bmw',
  BYD: 'byd',
  Chery: 'chery',
  Daihatsu: 'daihatsu',
  DFSK: 'dfsk',
  Hyundai: 'hyundai',
  Jeep: 'jeep',
  KIA: 'kia',
  Mazda: 'mazda',
  'Mercedes-Benz': 'mercedes-benz',
  MG: 'mg',
  MINI: 'mini',
  Mitsubishi: 'mitsubishi',
  Nissan: 'nissan',
  Subaru: 'subaru',
  Toyota: 'toyota',
  VinFast: 'vinfast',
  Wuling: 'wuling',
  Alessa: 'alessa',
  Alva: 'alva',
  Aprilia: 'aprilia',
  Benda: 'benda',
  Benelli: 'benelli',
  'Cleveland CycleWerks': 'cleveland-cyclewerks',
  Davigo: 'davigo',
  Gesits: 'gesits',
  Kawasaki: 'kawasaki',
  Morbidelli: 'morbidelli',
  'Moto Guzzi': 'moto-guzzi',
  Piaggio: 'piaggio',
  Rakata: 'rakata',
  Selis: 'selis',
  Smoot: 'smoot',
  Vespa: 'vespa',
  Viar: 'viar',
  Volta: 'volta',
  Yamaha: 'yamaha',
}

// Honda dan Suzuki memakai lambang berbeda untuk mobil dan motor.
const LOGO_PER_JENIS = {
  Honda: { mobil: 'honda-mobil', motor: 'honda-motor' },
  Suzuki: { mobil: 'suzuki-mobil', motor: 'suzuki-motor' },
}

function logoMerek(nama) {
  const berkas = LOGO_PER_JENIS[nama]?.[props.jenis] || BERKAS_LOGO[nama]
  return berkas ? `/merek/${berkas}.png` : ''
}

const tautanMerek = (m) => ({ name: 'unit-baru', query: { jenis: props.jenis, merek: m } })

</script>

<template>
  <section class="bagian-pilih-unit" :aria-labelledby="`pilih-${jenis}`">
    <header class="kepala-unit">
      <div>
        <h2 :id="`pilih-${jenis}`">{{ judul }}</h2>
        <p v-if="sub" class="sub-unit">{{ sub }}</p>
      </div>
      <RouterLink :to="{ name: 'unit-baru', query: { jenis } }" class="tautan-semua">
        Lihat semua {{ jenis }} →
      </RouterLink>
    </header>

    <div class="merek-kisi">
      <ul class="merek-rel" :aria-label="`Merek ${jenis} baru`">
        <li v-for="m in merekTampil" :key="m">
          <RouterLink :to="tautanMerek(m)" class="merek-kartu">
            <span class="merek-logo" aria-hidden="true">
              <img
                v-if="logoMerek(m)"
                v-malas="logoMerek(m)"
                alt=""
                loading="lazy"
                decoding="async"
              />
            </span>
            <span class="merek-nama">{{ m }}</span>
          </RouterLink>
        </li>
      </ul>
      <p v-if="maksMerek > 0 && merek.length > maksMerek" class="tautan-brand">
        <RouterLink :to="{ name: 'unit-baru', query: { jenis } }">
          Lihat semua brand {{ jenis }} →
        </RouterLink>
      </p>
    </div>
  </section>
</template>

<style scoped>
.bagian-pilih-unit {
  padding-top: 30px;
}
.kepala-unit {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px 16px;
}
.kepala-unit h2 {
  margin: 0;
  font-size: 1.18rem;
  letter-spacing: -0.01em;
  color: #141414;
}
.sub-unit {
  margin: 4px 0 0;
  font-size: 0.82rem;
  color: var(--teks-lembut);
}
.tautan-semua {
  font-size: 0.79rem;
  font-weight: 600;
  color: #8a6500;
  text-decoration: none;
  white-space: nowrap;
}
.tautan-semua:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

/* Kisi merek statis: semua logo tampil, tanpa guliran. */
.merek-kisi {
  margin-top: 16px;
}
.merek-rel {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(88px, 1fr));
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.merek-kartu {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 100%;
  min-height: 70px;
  padding: 8px 6px;
  background: #fff;
  border: 1px solid var(--garis);
  border-radius: 10px;
  text-decoration: none;
  transition: border-color 0.16s, box-shadow 0.16s, transform 0.16s;
}
.merek-kartu:hover {
  border-color: var(--aksen);
  box-shadow: 0 10px 18px -14px rgba(0, 0, 0, 0.5);
  transform: translateY(-2px);
}
.merek-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 88px;
  height: 26px;
}
.merek-logo img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}
.merek-nama {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.01em;
  color: #141414;
  line-height: 1.25;
  text-align: center;
  transition: color 0.16s;
}
.merek-kartu:hover .merek-nama {
  color: #8a6500;
}
.tautan-brand {
  margin: 10px 0 0;
  font-size: 0.75rem;
  text-align: right;
}
.tautan-brand a {
  color: #8a6500;
  font-weight: 600;
  text-decoration: none;
}
.tautan-brand a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

/* Ponsel: logo merek jadi guliran mendatar saja (tanpa geser vertikal,
   tanpa penanda/panah). */
@media (max-width: 699px) {
  .merek-rel {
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
  .merek-rel::-webkit-scrollbar {
    display: none;
  }
  .merek-rel > li {
    flex: 0 0 96px;
    scroll-snap-align: start;
  }
}
@media (max-width: 520px) {
  .merek-rel {
    margin-inline: -12px;
    padding-inline: 12px;
  }
}

@media (min-width: 700px) {
  .bagian-pilih-unit {
    padding-top: 44px;
  }
  .kepala-unit h2 {
    font-size: 1.34rem;
  }
  .merek-kartu {
    min-height: 76px;
  }
  .merek-logo {
    max-width: 96px;
    height: 28px;
  }
}
</style>
