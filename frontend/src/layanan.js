// Nomor WhatsApp tujuan (format internasional tanpa tanda +).
export const WA_NUMBER = '62895375647302'
export const WA_TAMPILAN = '0895-3756-47302'

// Tautan wa.me dengan pesan terisi otomatis.
export function tautanWhatsApp(pesan) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(pesan)}`
}

// Sumber tunggal pilihan layanan publik: satu entri per kategori,
// masing-masing dengan jenis kendaraan yang bisa dipilih di beranda.
export const layanan = [
  {
    key: 'bpkb',
    label: 'BPKB',
    judul: 'BPKB — dana tunai',
    keterangan: 'Pencairan dana tunai dengan jaminan BPKB kendaraan Anda.',
    ikon: '💰',
    jenis: [
      { key: 'motor', label: 'Motor' },
      { key: 'mobil', label: 'Mobil' },
    ],
  },
  {
    key: 'unit_baru',
    label: 'Unit Baru',
    judul: 'Unit Baru — kendaraan',
    keterangan: 'Pengajuan unit kendaraan baru sesuai pilihan Anda.',
    ikon: '🚘',
    jenis: [
      { key: 'motor', label: 'Motor' },
      { key: 'mobil', label: 'Mobil' },
    ],
  },
]

// Cari pasangan kategori + jenis kendaraan dari URL; null bila tidak dikenal.
export function cariLayanan(kategori, jenis) {
  const kategoriCocok = layanan.find((l) => l.key === kategori)
  const jenisCocok = kategoriCocok?.jenis.find((j) => j.key === jenis)
  if (!kategoriCocok || !jenisCocok) return null
  return { kategori: kategoriCocok, jenis: jenisCocok }
}
