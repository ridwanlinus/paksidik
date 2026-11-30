// Menyisipkan subjudul ke dalam array `isi` modul artikel.
//
// Pemakaian:
//   node scripts/sisip-subjudul.mjs scripts/outline-artikel.json
//
// Peta outline berisi: { "<slug>": [{ "sebelum": 2, "judul": "..." }, ...] }
// `sebelum` adalah indeks paragraf (0-based) yang akan didahului subjudul.
// Berkas yang sudah punya subjudul dilewati supaya aman dijalankan berulang.

import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const akar = join(dirname(fileURLToPath(import.meta.url)), '..')
const petaPath = process.argv[2]
if (!petaPath) {
  console.error('Pemakaian: node scripts/sisip-subjudul.mjs <peta-outline.json>')
  process.exit(1)
}

const peta = JSON.parse(readFileSync(join(akar, petaPath), 'utf8'))

function barisElemen(baris) {
  return /^ {4}(?:'|"|\{ subjudul)/.test(baris)
}

let diubah = 0
let dilewati = 0
let gagal = []

for (const [slug, daftar] of Object.entries(peta)) {
  const berkas = join(akar, 'src/artikel/isi', `${slug}.js`)
  const isi = readFileSync(berkas, 'utf8')
  const baris = isi.split('\n')

  if (isi.includes('subjudul')) {
    dilewati++
    continue
  }

  const mulai = baris.findIndex((b) => /^ {2}isi: \[/.test(b))
  if (mulai === -1) {
    gagal.push(`${slug}: blok isi tidak ditemukan`)
    continue
  }

  const indeksElemen = []
  for (let i = mulai + 1; i < baris.length; i++) {
    if (/^ {2}\],?$/.test(baris[i])) break
    if (barisElemen(baris[i])) indeksElemen.push(i)
  }

  // Sisipkan dari bawah agar nomor baris di atasnya tidak bergeser.
  const urut = [...daftar].sort((a, b) => b.sebelum - a.sebelum)
  for (const { sebelum, judul } of urut) {
    if (sebelum < 0 || sebelum >= indeksElemen.length) {
      gagal.push(`${slug}: indeks ${sebelum} di luar jangkauan (${indeksElemen.length} paragraf)`)
      continue
    }
    baris.splice(indeksElemen[sebelum], 0, `    { subjudul: ${JSON.stringify(judul)} },`)
  }

  writeFileSync(berkas, baris.join('\n'))
  diubah++
}

console.log(`subjudul disisipkan: ${diubah} artikel, dilewati: ${dilewati}`)
if (gagal.length) {
  console.log('perlu dicek:')
  for (const g of gagal) console.log(' -', g)
  process.exit(1)
}
