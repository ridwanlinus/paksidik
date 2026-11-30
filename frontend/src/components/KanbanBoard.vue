<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const statuses = [
  { key: 'baru', label: 'Baru' },
  { key: 'verifikasi', label: 'Verifikasi' },
  { key: 'disetujui', label: 'Disetujui' },
  { key: 'ditolak', label: 'Ditolak' },
]
const labelStatus = Object.fromEntries(statuses.map((s) => [s.key, s.label]))
const labelKategori = {
  bpkb: 'BPKB',
  unit_baru: 'Unit Baru',
}
const labelJenis = { motor: 'Motor', mobil: 'Mobil' }

const daftar = ref([])
const memuat = ref(true)
const pesan = ref('')
const pesanError = ref(false)
const cari = ref('')
const kolomAktif = ref('')
const idDiseret = ref(null)

const tersaring = computed(() => {
  const q = cari.value.trim().toLowerCase()
  if (!q) return daftar.value
  return daftar.value.filter((p) =>
    [p.nama_pemohon, p.no_telepon, p.catatan, labelKategori[p.kategori], labelJenis[p.jenis_kendaraan]]
      .join(' ')
      .toLowerCase()
      .includes(q),
  )
})

function kartu(status) {
  return tersaring.value.filter((p) => p.status === status)
}

// Pengajuan unit baru menyimpan pilihannya di catatan: "Unit: Toyota Agya · warna White — <catatan>"
function rincian(p) {
  const teks = p.catatan || ''
  const cocok = p.kategori === 'unit_baru' ? teks.match(/^Unit:\s*(.+?)(?:\s+—\s+([\s\S]*))?$/) : null
  if (!cocok) return { unit: '', catatan: teks }
  return { unit: cocok[1].trim(), catatan: (cocok[2] || '').trim() }
}

const rincianPeta = computed(() =>
  Object.fromEntries(daftar.value.map((p) => [p.id, rincian(p)])),
)

function tanggal(nilai) {
  return new Date(nilai).toLocaleDateString('id-ID', { day: '2-digit', month: 'short' })
}

async function muat() {
  memuat.value = true
  try {
    const res = await fetch('/api/pengajuan')
    if (res.status === 401) {
      // Sesi habis: kembali ke halaman login.
      router.replace({ name: 'login' })
      return
    }
    if (!res.ok) throw new Error('Gagal memuat pengajuan.')
    daftar.value = await res.json()
  } catch (e) {
    pesan.value = e.message
    pesanError.value = true
  } finally {
    memuat.value = false
  }
}

async function pindah(p, statusBaru) {
  if (!statusBaru || statusBaru === p.status) return
  const lama = p.status
  p.status = statusBaru // tampilkan dulu, batalkan bila server menolak
  try {
    const res = await fetch(`/api/pengajuan/${p.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: statusBaru }),
    })
    if (res.status === 401) {
      p.status = lama
      router.replace({ name: 'login' })
      return
    }
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Gagal mengubah status.')
    Object.assign(p, data)
    pesan.value = `Pengajuan #${p.id} dipindah ke ${labelStatus[statusBaru]}.`
    pesanError.value = false
  } catch (e) {
    p.status = lama
    pesan.value = e.message
    pesanError.value = true
  }
}

function mulaiSeret(event, p) {
  idDiseret.value = p.id
  event.dataTransfer.effectAllowed = 'move'
  event.dataTransfer.setData('text/plain', String(p.id))
}

function lewatiKolom(event, key) {
  event.preventDefault()
  event.dataTransfer.dropEffect = 'move'
  kolomAktif.value = key
}

function jatuhkan(event, key) {
  event.preventDefault()
  const mentah = event.dataTransfer.getData('text/plain')
  const id = idDiseret.value ?? Number(mentah)
  kolomAktif.value = ''
  idDiseret.value = null
  const p = daftar.value.find((x) => x.id === id)
  if (p) pindah(p, key)
}

onMounted(muat)

defineExpose({ muat })
</script>

<template>
  <section class="kartu papan-wrap">
    <header class="kepala">
      <h2>Pipeline pengajuan</h2>
      <div class="aksi">
        <input v-model.trim="cari" type="search" placeholder="Cari nama, telepon, atau unit" />
        <button class="sekunder" type="button" @click="muat">Muat ulang</button>
      </div>
    </header>

    <p v-if="pesan" class="pesan" :class="{ error: pesanError }">{{ pesan }}</p>
    <p v-if="memuat" class="kosong">Memuat pengajuan...</p>

    <div class="papan">
      <div
        v-for="s in statuses"
        :key="s.key"
        class="kolom"
        :class="[`kolom-${s.key}`, { aktif: kolomAktif === s.key }]"
        @dragover="lewatiKolom($event, s.key)"
        @dragleave="kolomAktif = ''"
        @drop="jatuhkan($event, s.key)"
      >
        <div class="kolom-kepala">
          <span class="titik" :class="`titik-${s.key}`"></span>
          <strong>{{ s.label }}</strong>
          <span class="jumlah">{{ kartu(s.key).length }}</span>
        </div>

        <p v-if="!kartu(s.key).length" class="kosong kolom-kosong">Belum ada</p>

        <article
          v-for="p in kartu(s.key)"
          :key="p.id"
          class="kartu-item"
          :class="{ diseret: idDiseret === p.id }"
          draggable="true"
          @dragstart="mulaiSeret($event, p)"
          @dragend="idDiseret = null"
        >
          <div class="baris">
            <strong>#{{ p.id }} {{ p.nama_pemohon }}</strong>
            <span class="tanggal">{{ tanggal(p.created_at) }}</span>
          </div>
          <div class="badge" :class="`badge-${p.kategori}`">
            {{ labelKategori[p.kategori] }} · {{ labelJenis[p.jenis_kendaraan] }}
          </div>
          <div class="meta">{{ p.no_telepon }}</div>
          <p v-if="rincianPeta[p.id]?.unit" class="unit-pilihan">
            <span class="unit-label">Unit</span>
            {{ rincianPeta[p.id].unit }}
          </p>
          <div v-if="rincianPeta[p.id]?.catatan" class="meta catatan">
            {{ rincianPeta[p.id].catatan }}
          </div>

          <select
            class="pilih-status"
            :value="p.status"
            aria-label="Ubah status"
            @change="pindah(p, $event.target.value)"
          >
            <option v-for="o in statuses" :key="o.key" :value="o.key">{{ o.label }}</option>
          </select>
        </article>
      </div>
    </div>

    <p class="petunjuk">Geser kartu ke kolom lain (desktop) atau ubah lewat pilihan status di kartu.</p>
  </section>
</template>

<style scoped>
.papan-wrap {
  padding: 16px;
}
.kepala {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.kepala h2 {
  margin: 0;
}
.aksi {
  display: flex;
  gap: 8px;
  flex: 1 1 240px;
  justify-content: flex-end;
}
.aksi input {
  flex: 1;
  min-width: 0;
  padding: 9px 13px;
  font-size: 0.85rem;
  color: var(--teks);
  background: var(--permukaan-lembut);
  border: 1px solid var(--garis);
  border-radius: 999px;
}
.aksi input::placeholder {
  color: var(--teks-samar);
}
.aksi input:focus-visible {
  background: #fff;
}
.sekunder {
  padding: 9px 13px;
  font-size: 0.8rem;
  font-weight: 600;
  border: 1px solid var(--garis);
  background: var(--permukaan);
  border-radius: 999px;
  color: var(--teks-lembut);
  white-space: nowrap;
}
.sekunder:hover {
  color: var(--utama-gelap);
  border-color: var(--utama-cerah);
  background: var(--utama-tipis);
}
.papan {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding: 2px 2px 8px;
  scroll-snap-type: x proximity;
}
.kolom {
  --warna: var(--utama);
  --tipis: var(--utama-tipis);
  flex: 0 0 82%;
  max-width: 300px;
  scroll-snap-align: start;
  background: linear-gradient(180deg, var(--tipis) 0%, rgba(255, 255, 255, 0.55) 100%);
  border: 1px solid var(--garis);
  border-top: 3px solid var(--warna);
  border-radius: 14px;
  padding: 10px;
  min-height: 140px;
  transition:
    background 0.15s ease,
    box-shadow 0.15s ease;
}
.kolom-baru {
  --warna: var(--biru);
  --tipis: var(--biru-tipis);
}
.kolom-verifikasi {
  --warna: var(--kuning);
  --tipis: var(--kuning-tipis);
}
.kolom-disetujui {
  --warna: var(--hijau);
  --tipis: var(--hijau-tipis);
}
.kolom-ditolak {
  --warna: var(--merah);
  --tipis: var(--merah-tipis);
}
.kolom.aktif {
  background: #fff;
  border-color: var(--warna);
  outline: 2px dashed var(--warna);
  outline-offset: 2px;
  box-shadow: 0 0 0 6px var(--tipis);
}
.kolom-kepala {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  margin-bottom: 10px;
  color: var(--teks);
}
.titik {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--warna);
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.85);
}
.titik-baru {
  background: var(--biru);
}
.titik-verifikasi {
  background: var(--kuning);
}
.titik-disetujui {
  background: var(--hijau);
}
.titik-ditolak {
  background: var(--merah);
}
.jumlah {
  margin-left: auto;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid var(--garis);
  border-radius: 999px;
  padding: 0 8px;
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 1.6;
  color: var(--warna);
}
.kartu-item {
  background: var(--permukaan);
  border: 1px solid var(--garis);
  border-left: 3px solid var(--warna);
  border-radius: 10px;
  padding: 10px 11px;
  margin-bottom: 9px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  cursor: grab;
  transition:
    transform 0.12s ease,
    box-shadow 0.15s ease;
}
.kartu-item:hover {
  transform: translateY(-1px);
  box-shadow: var(--bayang-angkat);
}
.kartu-item:active {
  cursor: grabbing;
}
.kartu-item.diseret {
  opacity: 0.55;
  transform: rotate(-0.6deg) scale(0.99);
}
.baris {
  display: flex;
  justify-content: space-between;
  gap: 6px;
  font-size: 0.82rem;
  color: var(--teks);
  line-height: 1.35;
}
.tanggal {
  color: var(--teks-samar);
  font-size: 0.72rem;
  font-weight: 500;
  white-space: nowrap;
}
.badge {
  display: inline-block;
  margin-top: 6px;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  background: var(--utama-tipis);
  color: var(--utama-gelap);
  border-radius: 999px;
  padding: 2px 8px;
}
.badge-unit_baru {
  background: var(--aksen-tipis);
  color: var(--aksen-gelap);
}
.meta {
  font-size: 0.75rem;
  color: var(--teks-lembut);
  margin-top: 5px;
}
.catatan {
  color: var(--teks-samar);
  line-height: 1.4;
}
.unit-pilihan {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin: 7px 0 0;
  padding: 4px 8px;
  font-size: 0.78rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--aksen-gelap);
  background: var(--aksen-tipis);
  border-radius: 6px;
}
.unit-label {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--teks-samar);
}
.pilih-status {
  width: 100%;
  margin-top: 9px;
  padding: 6px 8px;
  font-size: 0.75rem;
  color: var(--teks);
  border: 1px solid var(--garis);
  border-radius: 8px;
  background: var(--permukaan-lembut);
}
.pilih-status:hover {
  border-color: var(--garis-tegas);
}
.kosong {
  margin: 0;
  font-size: 0.78rem;
  color: var(--teks-samar);
}
.kolom-kosong {
  border: 1px dashed var(--garis-tegas);
  border-radius: 10px;
  padding: 14px 10px;
  text-align: center;
  background: rgba(255, 255, 255, 0.45);
}
.pesan {
  margin: 0 0 12px;
  padding: 9px 12px;
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--hijau);
  background: var(--hijau-tipis);
  border-radius: 10px;
}
.pesan.error {
  color: var(--merah);
  background: var(--merah-tipis);
}
.petunjuk {
  margin: 10px 0 0;
  font-size: 0.72rem;
  color: var(--teks-samar);
}

/* Desktop: keempat kolom muat sejajar tanpa geser samping. */
@media (min-width: 900px) {
  .papan {
    overflow-x: visible;
  }
  .kolom {
    flex: 1 1 0;
    min-width: 0;
    max-width: none;
  }
  .papan-wrap {
    padding: 20px;
  }
}
</style>
