<script setup>
import { computed, ref } from 'vue'
import { cariLayanan, tautanWhatsApp, WA_TAMPILAN } from '../layanan'

const props = defineProps({
  kategori: { type: String, required: true },
  jenisKendaraan: { type: String, required: true },
  // Diisi bila pengunjung datang dari katalog unit baru (?unit=...&warna=...).
  unit: { type: String, default: '' },
  warna: { type: String, default: '' },
})

const emit = defineEmits(['tersimpan'])

// Layanan sudah dipilih di halaman beranda; form hanya mengisi data pemohon.
const info = computed(() => cariLayanan(props.kategori, props.jenisKendaraan))

// Ringkasan unit yang dipilih di katalog, mis. "Toyota Avanza · warna White".
const unitDipilih = computed(() => props.unit.trim())
const warnaDipilih = computed(() => props.warna.trim())
const ringkasUnit = computed(() =>
  [unitDipilih.value, warnaDipilih.value ? `warna ${warnaDipilih.value}` : '']
    .filter(Boolean)
    .join(' · '),
)

const mengirim = ref(false)
const pesan = ref('')
const pesanError = ref(false)

const form = ref({
  nama_pemohon: '',
  no_telepon: '',
  catatan: '',
})

// Susun pesan WhatsApp berisi ringkasan pengajuan yang baru dikirim.
function tautanWa(p) {
  const baris = [
    'Halo, saya ingin mengajukan pinjaman melalui Gadai Cepat BPKB.',
    '',
    `No. pengajuan: #${p.id}`,
    `Layanan: ${info.value.kategori.judul}`,
    `Kendaraan: ${info.value.jenis.label}`,
  ]
  if (ringkasUnit.value) baris.push(`Unit dipilih: ${ringkasUnit.value}`)
  baris.push(`Nama: ${p.nama_pemohon}`, `No. telepon: ${p.no_telepon}`)

  // Catatan dari server sudah memuat awalan unit; cukup tampilkan catatan pengguna.
  const awalanUnit = ringkasUnit.value ? `Unit: ${ringkasUnit.value}` : ''
  const catatanPengguna = awalanUnit && p.catatan?.startsWith(awalanUnit)
    ? p.catatan.slice(awalanUnit.length).replace(/^\s*—\s*/, '').trim()
    : p.catatan
  if (catatanPengguna) baris.push(`Catatan: ${catatanPengguna}`)
  return tautanWhatsApp(baris.join('\n'))
}

async function kirim() {
  mengirim.value = true
  pesan.value = ''
  pesanError.value = false
  try {
    const res = await fetch('/api/pengajuan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form.value,
        // Unit pilihan disimpan di catatan karena tabel pengajuan belum punya kolomnya.
        catatan: [
          ringkasUnit.value ? `Unit: ${ringkasUnit.value}` : '',
          form.value.catatan,
        ]
          .filter(Boolean)
          .join(' — '),
        kategori: props.kategori,
        jenis_kendaraan: props.jenisKendaraan,
      }),
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Pengajuan gagal dikirim.')
    pesan.value = `Pengajuan #${data.id} diterima. Mengalihkan ke WhatsApp...`
    form.value.nama_pemohon = ''
    form.value.no_telepon = ''
    form.value.catatan = ''
    emit('tersimpan', data)
    // Lanjutkan ke WhatsApp dengan ringkasan pengajuan.
    window.location.href = tautanWa(data)
  } catch (e) {
    pesan.value = e.message
    pesanError.value = true
  } finally {
    mengirim.value = false
  }
}
</script>

<template>
  <form class="kartu" @submit.prevent="kirim">
    <h2>Data pemohon</h2>

    <p v-if="info" class="ringkasan">
      <span class="chip">{{ info.kategori.label }}</span>
      <span class="chip chip-jenis">{{ info.jenis.label }}</span>
      <RouterLink to="/layanan" class="ubah">Ubah</RouterLink>
    </p>

    <div v-if="ringkasUnit" class="unit-dipilih">
      <span class="unit-label">Unit dipilih</span>
      <strong class="unit-nama">{{ unitDipilih }}</strong>
      <span v-if="warnaDipilih" class="unit-warna">Warna {{ warnaDipilih }}</span>
      <RouterLink
        :to="{ name: 'unit-baru', query: { jenis: jenisKendaraan } }"
        class="ganti-unit"
      >Ganti unit</RouterLink>
    </div>

    <label>
      Nama pemohon
      <input v-model.trim="form.nama_pemohon" type="text" required placeholder="Nama lengkap" />
    </label>

    <label>
      No. telepon
      <input v-model.trim="form.no_telepon" type="tel" required placeholder="08xxxxxxxxxx" />
    </label>

    <label>
      Catatan (opsional)
      <textarea v-model.trim="form.catatan" rows="2" placeholder="Tahun, merek, atau info lain"></textarea>
    </label>

    <button type="submit" :disabled="mengirim">
      {{ mengirim ? 'Mengirim...' : 'Kirim & lanjut WhatsApp' }}
    </button>

    <p class="catatan-wa">
      Setelah terkirim, Anda diarahkan ke WhatsApp {{ WA_TAMPILAN }} dengan ringkasan pengajuan.
    </p>

    <p v-if="pesan" class="pesan" :class="{ error: pesanError }">{{ pesan }}</p>
  </form>
</template>

<style scoped>
form.kartu {
  margin-bottom: 0;
}
.ringkasan {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0 0 14px;
}
.chip {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.01em;
  padding: 3px 10px;
  border-radius: 999px;
  color: var(--utama-gelap);
  background: var(--utama-tipis);
}
.chip-jenis {
  color: var(--aksen-gelap);
  background: var(--aksen-tipis);
}
.ubah {
  margin-left: auto;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--teks-lembut);
  text-decoration: none;
  border-bottom: 1px solid var(--garis-tegas);
}
.ubah:hover {
  color: var(--utama-gelap);
  border-color: var(--utama);
}
.unit-dipilih {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  margin: 0 0 14px;
  padding: 12px 14px;
  font-size: 0.82rem;
  background: var(--permukaan-lembut);
  border: 1px solid var(--garis);
  border-left: 3px solid var(--aksen);
  border-radius: 10px;
}
.unit-label {
  flex: 0 0 100%;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--teks-samar);
}
.unit-nama {
  font-size: 0.92rem;
  color: var(--teks);
}
.unit-warna {
  font-size: 0.78rem;
  color: var(--teks-lembut);
}
.ganti-unit {
  margin-left: auto;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--utama-cerah);
  text-decoration: none;
  border-bottom: 1px solid transparent;
}
.ganti-unit:hover {
  border-color: currentColor;
}
label {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  margin-bottom: 12px;
  color: var(--teks-lembut);
}
input,
textarea {
  display: block;
  width: 100%;
  box-sizing: border-box;
  margin-top: 5px;
  padding: 11px 12px;
  font-size: 0.95rem;
  font-weight: 400;
  color: var(--teks);
  border: 1px solid var(--garis);
  border-radius: 10px;
  background: var(--permukaan-lembut);
}
input:focus-visible,
textarea:focus-visible {
  background: #fff;
}
button {
  width: 100%;
  padding: 13px;
  font-size: 0.95rem;
  font-weight: 700;
  border: 0;
  border-radius: 10px;
  background: var(--gradien-utama);
  color: #fff;
  box-shadow: 0 10px 20px -12px rgba(0, 0, 0, 0.45);
}
button:hover:not(:disabled) {
  filter: brightness(1.06);
}
button:active:not(:disabled) {
  transform: translateY(1px);
}
button:disabled {
  background: #c9c9c9;
  box-shadow: none;
  cursor: not-allowed;
}
.pesan {
  margin: 12px 0 0;
  padding: 9px 12px;
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--hijau);
  background: var(--hijau-tipis);
  border-radius: 10px;
}
.pesan.error {
  color: var(--merah);
  background: var(--merah-tipis);
}
.catatan-wa {
  margin: 10px 0 0;
  font-size: 0.76rem;
  color: var(--teks-samar);
  text-align: center;
}

/* Desktop: nama & telepon sebaris, catatan dan tombol selebar kartu. */
@media (min-width: 640px) {
  form.kartu {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 14px;
    padding: 22px;
  }
  form.kartu > h2,
  form.kartu > .ringkasan,
  form.kartu > .unit-dipilih,
  form.kartu > button,
  form.kartu > .catatan-wa,
  form.kartu > .pesan,
  form.kartu > label:has(textarea) {
    grid-column: 1 / -1;
  }
  form.kartu > label {
    margin-bottom: 14px;
  }
  form.kartu > button {
    margin-top: 2px;
  }
}
</style>
