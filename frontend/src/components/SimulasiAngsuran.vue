<script setup>
import { computed, ref } from 'vue'
import { tautanWhatsApp } from '../layanan'

// Kalkulator angsuran gadai BPKB dengan skema bunga flat, mengikuti tabel
// referensi angsuran pasar (multifinance):
// angsuran = (dana + bunga flat + biaya) / tenor.
// Tiap jenis jaminan punya daftar tenor sendiri; bunga flat per bulan dan biaya
// tetap (administrasi, fidusia, asuransi) dikalibrasi ke baris-baris tabel acuan
// sehingga selisih angsuran ≤ 2,5% (motor) dan ≤ 2,2% (mobil) di seluruh tabel.
// Ubah angka di sini bila ketentuan resmi berubah.
const JAMINAN = [
  {
    key: 'motor',
    label: 'Motor',
    min: 3_000_000,
    max: 20_000_000,
    langkah: 500_000,
    tarif: [
      { tenor: 11, bunga: 2.656, biaya: 995_000 },
      { tenor: 17, bunga: 2.662, biaya: 1_142_000 },
      { tenor: 23, bunga: 2.723, biaya: 1_305_000 },
      { tenor: 29, bunga: 2.792, biaya: 1_478_000 },
      { tenor: 35, bunga: 2.872, biaya: 1_659_000 },
    ],
  },
  {
    key: 'mobil',
    label: 'Mobil',
    min: 25_000_000,
    max: 200_000_000,
    langkah: 5_000_000,
    tarif: [
      { tenor: 11, bunga: 1.154, biaya: 4_635_000 },
      { tenor: 23, bunga: 1.087, biaya: 8_128_000 },
      { tenor: 35, bunga: 1.109, biaya: 10_405_000 },
      { tenor: 47, bunga: 1.076, biaya: 13_395_000 },
    ],
  },
]

const jaminanKey = ref('motor')
const jaminan = computed(() => JAMINAN.find((j) => j.key === jaminanKey.value))
const dana = ref(10_000_000)
const tenor = ref(11)

function pilihJaminan(key) {
  jaminanKey.value = key
  const j = jaminan.value
  // Jaga agar dana dan tenor tetap masuk rentang jaminan yang dipilih.
  dana.value = Math.min(Math.max(dana.value, j.min), j.max)
  if (!j.tarif.some((t) => t.tenor === tenor.value)) tenor.value = j.tarif[0].tenor
}

function rupiah(nilai) {
  return `Rp${Math.round(nilai).toLocaleString('id-ID')}`
}
function rupiahRingkas(nilai) {
  return `Rp${(nilai / 1_000_000).toLocaleString('id-ID')} jt`
}

const tarif = computed(
  () => jaminan.value.tarif.find((t) => t.tenor === tenor.value) || jaminan.value.tarif[0],
)
const labelBunga = computed(() =>
  tarif.value.bunga.toLocaleString('id-ID', { maximumFractionDigits: 3 }),
)
const bunga = computed(() => dana.value * (tarif.value.bunga / 100) * tenor.value)
const admin = computed(() => tarif.value.biaya)
// Dibulatkan ke ribuan terdekat agar angkanya mudah dibaca dan totalnya konsisten.
const angsuran = computed(
  () => Math.round((dana.value + bunga.value + admin.value) / tenor.value / 1000) * 1000,
)
const totalBayar = computed(() => angsuran.value * tenor.value)
const totalBiaya = computed(() => totalBayar.value - dana.value)

// Hasil simulasi ikut dikirim agar tim tinggal mengonfirmasi angka pastinya.
const tautanSimulasi = computed(() =>
  tautanWhatsApp(
    [
      'Halo, saya ingin simulasi pinjaman dana tunai dengan jaminan BPKB.',
      '',
      `Jaminan: BPKB ${jaminan.value.label}`,
      `Rencana dana: ${rupiah(dana.value)}`,
      `Tenor: ${tenor.value} bulan`,
      `Perkiraan angsuran dari kalkulator: ${rupiah(angsuran.value)}/bulan`,
      '',
      'Mohon info angsuran pasti dan syaratnya.',
    ].join('\n'),
  ),
)
</script>

<template>
  <div class="simulasi-wrap">
    <p class="intro">
      Angsuran dihitung dengan bunga flat dan biaya (administrasi, fidusia, serta asuransi) sesuai
      tabel referensi angsuran pasar. Geser dana, pilih tenor, lalu lihat angsurannya.
    </p>

    <div class="simulasi">
      <div class="simulasi-masukan">
        <div class="bidang">
          <span class="bidang-label">Jenis jaminan</span>
          <div class="tenor pilih-jenis" role="group" aria-label="Pilih jenis jaminan">
            <button
              v-for="j in JAMINAN"
              :key="j.key"
              type="button"
              class="tenor-tombol"
              :class="{ aktif: jaminanKey === j.key }"
              :aria-pressed="jaminanKey === j.key"
              @click="pilihJaminan(j.key)"
            >
              {{ j.label }}
            </button>
          </div>
        </div>

        <label class="bidang">
          <span class="bidang-label">
            Jumlah dana <strong class="bidang-nilai">{{ rupiah(dana) }}</strong>
          </span>
          <input
            v-model.number="dana"
            class="geser"
            type="range"
            :min="jaminan.min"
            :max="jaminan.max"
            :step="jaminan.langkah"
          />
          <span class="rentang" aria-hidden="true">
            <span>{{ rupiahRingkas(jaminan.min) }}</span>
            <span>{{ rupiahRingkas(jaminan.max) }}</span>
          </span>
        </label>

        <div class="bidang">
          <span class="bidang-label">Tenor</span>
          <div
            class="tenor"
            role="group"
            aria-label="Pilih tenor dalam bulan"
            :style="{ gridTemplateColumns: `repeat(${jaminan.tarif.length}, minmax(0, 1fr))` }"
          >
            <button
              v-for="t in jaminan.tarif"
              :key="t.tenor"
              type="button"
              class="tenor-tombol"
              :class="{ aktif: tenor === t.tenor }"
              :aria-pressed="tenor === t.tenor"
              @click="tenor = t.tenor"
            >
              {{ t.tenor }} bln
            </button>
          </div>
        </div>
      </div>

      <div class="simulasi-hasil" aria-live="polite">
        <span class="hasil-label">Perkiraan angsuran</span>
        <p class="hasil-angka">{{ rupiah(angsuran) }} <span class="hasil-per">/bulan</span></p>
        <dl class="hasil-rincian">
          <div>
            <dt>Dana diterima</dt>
            <dd>{{ rupiah(dana) }}</dd>
          </div>
          <div>
            <dt>Bunga ({{ tenor }} bln)</dt>
            <dd>{{ rupiah(bunga) }}</dd>
          </div>
          <div>
            <dt>Biaya admin, fidusia &amp; asuransi</dt>
            <dd>{{ rupiah(admin) }}</dd>
          </div>
          <div>
            <dt>Total pembayaran</dt>
            <dd>{{ rupiah(totalBayar) }}</dd>
          </div>
          <div>
            <dt>Total biaya</dt>
            <dd>{{ rupiah(totalBiaya) }}</dd>
          </div>
        </dl>
        <p class="hasil-catatan">
          Perkiraan memakai bunga flat {{ labelBunga }}% per bulan untuk tenor {{ tenor }} bulan,
          ditambah biaya {{ rupiah(admin) }} yang sudah mencakup administrasi, fidusia, dan
          asuransi. Angsuran pasti ditentukan setelah penilaian unit oleh tim kami.
        </p>
        <a class="tombol" :href="tautanSimulasi" target="_blank" rel="noopener">
          Kirim simulasi ke WhatsApp
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.intro {
  margin: 0 0 12px;
  max-width: 62ch;
  font-size: 0.85rem;
  line-height: 1.55;
  color: var(--teks-lembut);
}

.simulasi {
  display: grid;
  gap: 14px;
}
.simulasi-masukan {
  display: grid;
  align-content: center;
  gap: 18px;
  padding: 16px;
  background: var(--permukaan);
  border: 1px solid var(--garis);
  border-radius: 14px;
  box-shadow: var(--bayang-kartu);
}
.bidang {
  display: grid;
  gap: 8px;
}
.bidang-label {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--teks-lembut);
}
.bidang-nilai {
  font-size: 1rem;
  font-weight: 700;
  color: var(--utama-gelap);
}
.geser {
  width: 100%;
  margin: 0;
  accent-color: var(--utama);
  cursor: pointer;
}
.rentang {
  display: flex;
  justify-content: space-between;
  font-size: 0.72rem;
  color: var(--teks-samar);
}
.tenor {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 8px;
}
.pilih-jenis {
  grid-template-columns: 1fr 1fr;
}
.tenor-tombol {
  padding: 9px 4px;
  font-family: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--teks-lembut);
  background: var(--permukaan-lembut);
  border: 1px solid var(--garis);
  border-radius: 10px;
  cursor: pointer;
  transition:
    background 0.15s ease,
    color 0.15s ease,
    border-color 0.15s ease;
}
.tenor-tombol:hover {
  border-color: var(--utama-cerah);
  color: var(--utama-gelap);
}
.tenor-tombol.aktif {
  color: #fff;
  background: var(--utama);
  border-color: var(--utama);
}
.tenor-tombol:focus-visible {
  outline: 2px solid var(--utama);
  outline-offset: 2px;
}
.simulasi-hasil {
  display: flex;
  flex-direction: column;
  padding: 18px;
  border-radius: 14px;
  background: var(--utama-tipis);
  border: 1px solid var(--garis);
}
.hasil-label {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--utama-gelap);
}
.hasil-angka {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 6px;
  margin: 6px 0 14px;
  font-size: 1.7rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--utama-gelap);
}
.hasil-per {
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0;
  color: var(--teks-lembut);
}
.hasil-rincian {
  margin: 0;
  display: grid;
  gap: 8px;
}
.hasil-rincian div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 8px;
  border-bottom: 1px dashed rgba(245, 196, 0, 0.28);
}
.hasil-rincian div:last-child {
  padding-bottom: 0;
  border-bottom: 0;
}
.hasil-rincian dt {
  font-size: 0.79rem;
  color: var(--teks-lembut);
}
.hasil-rincian dd {
  margin: 0;
  font-size: 0.82rem;
  font-weight: 700;
  text-align: right;
}
.hasil-catatan {
  margin: 14px 0 0;
  font-size: 0.72rem;
  line-height: 1.5;
  color: var(--teks-samar);
}
.tombol {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  margin-top: 14px;
  padding: 11px 18px;
  font-size: 0.85rem;
  font-weight: 700;
  font-family: inherit;
  text-decoration: none;
  border-radius: 11px;
  border: 1px solid transparent;
  color: #fff;
  background: var(--utama);
  transition:
    transform 0.12s ease,
    background 0.15s ease;
}
.tombol:hover {
  background: var(--utama-gelap);
  transform: translateY(-1px);
}
.tombol:focus-visible {
  outline: 2px solid var(--utama);
  outline-offset: 2px;
}

/* Desktop: kolom input dan hasil berdampingan pada halaman yang lebar. */
@media (min-width: 900px) {
  .simulasi {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
    gap: 18px;
  }
  .simulasi-masukan {
    padding: 20px;
  }
  .simulasi-hasil {
    padding: 22px;
  }
  .hasil-angka {
    font-size: 2rem;
  }
}
</style>
