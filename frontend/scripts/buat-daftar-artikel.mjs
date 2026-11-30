// Skrip pembuat indeks artikel.
// Jalankan dari folder frontend: `npm run artikel`
//
// Setiap artikel disimpan sebagai modul di src/artikel/isi/<slug>.js dengan
// export default berisi metadata + paragraf. Skrip ini membaca semua modul
// tersebut lalu menulis ulang src/artikel/daftar.js (metadata saja, tanpa isi)
// agar halaman /artikel ringan dan tiap artikel tetap dimuat terpisah.

import { readdir, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'
import { gambarUntuk } from '../src/artikel/gambar.js'

const folder = new URL('../src/artikel/isi/', import.meta.url)
const tujuan = new URL('../src/artikel/daftar.js', import.meta.url)

const berkas = (await readdir(folder)).filter((nama) => nama.endsWith('.js'))
const entri = []

for (const nama of berkas) {
  const modul = await import(pathToFileURL(path.join(fileURLToPath(folder), nama)).href)
  const a = modul.default
  if (!a?.slug || !a?.judul || !a?.iso) {
    throw new Error(`Artikel ${nama} tidak lengkap: butuh slug, judul, dan iso.`)
  }
  entri.push({
    slug: a.slug,
    judul: a.judul,
    jenis: a.jenis ?? 'umum',
    topik: a.topik ?? '',
    iso: a.iso,
    tanggal: a.tanggal,
    ringkas: a.ringkas ?? '',
    gambar: gambarUntuk(a.slug) ?? undefined,
  })
}

// Terbaru di atas; bila tanggalnya sama, urutkan menurut judul agar stabil.
entri.sort((a, b) => (a.iso === b.iso ? a.judul.localeCompare(b.judul) : b.iso.localeCompare(a.iso)))

const isi = `// BERKAS OTOMATIS — jangan diedit manual.
// Sumber: src/artikel/isi/*.js, dibuat ulang oleh scripts/buat-daftar-artikel.mjs
// (jalankan \`npm run artikel\` di folder frontend).
//
// Isi tiap artikel tidak ikut di sini agar halaman daftar tetap ringan;
// paragrafnya dimuat terpisah lewat import.meta.glob di ArtikelDetailView.

export const daftarArtikel = ${JSON.stringify(entri, null, 2)}

export function cariArtikel(slug) {
  return daftarArtikel.find((a) => a.slug === slug) ?? null
}
`

await writeFile(tujuan, isi, 'utf8')
console.log(`daftar.js diperbarui: ${entri.length} artikel.`)
