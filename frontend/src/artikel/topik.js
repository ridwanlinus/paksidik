// Menghitung jumlah artikel per topik, diurutkan dari yang paling banyak.
import { daftarArtikel } from './daftar'

export function hitungTopik() {
  const hitung = new Map()
  for (const a of daftarArtikel) {
    if (!a.topik) continue
    hitung.set(a.topik, (hitung.get(a.topik) || 0) + 1)
  }
  return [...hitung.entries()]
    .map(([nama, jumlah]) => ({ nama, jumlah }))
    .sort((a, b) => b.jumlah - a.jumlah || a.nama.localeCompare(b.nama))
}
