// Menerapkan judul & subjudul versi kata kunci ke modul artikel.
//
// Pemakaian:
//   node scripts/perbaiki-kata-kunci.mjs scripts/kata-kunci-artikel.json
//
// Jumlah subjudul di peta harus sama dengan yang ada di berkas artikel,
// supaya tidak ada heading yang tertukar posisinya.

import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const akar = join(dirname(fileURLToPath(import.meta.url)), '..')
const petaPath = process.argv[2]
if (!petaPath) {
  console.error('Pemakaian: node scripts/perbaiki-kata-kunci.mjs <peta-kata-kunci.json>')
  process.exit(1)
}

const peta = JSON.parse(readFileSync(join(akar, petaPath), 'utf8'))
const petaOutline = JSON.parse(readFileSync(join(akar, 'scripts/outline-artikel.json'), 'utf8'))

const masalah = []
let diterapkan = 0

for (const [slug, data] of Object.entries(peta)) {
  const berkas = join(akar, 'src/artikel/isi', `${slug}.js`)
  let isi = readFileSync(berkas, 'utf8')

  const barisJudul = isi.match(/^ {2}judul: (".*"|'.*'),$/m)
  const barisSub = [...isi.matchAll(/^ {4}\{ subjudul: (".*"|'.*') \},$/gm)]

  if (!barisJudul) {
    masalah.push(`${slug}: baris judul tidak ditemukan`)
    continue
  }
  if (barisSub.length !== data.subjudul.length) {
    masalah.push(`${slug}: subjudul di berkas ${barisSub.length}, di peta ${data.subjudul.length}`)
    continue
  }

  // Ganti dari bawah agar posisi tetap valid.
  for (let i = barisSub.length - 1; i >= 0; i--) {
    const cocok = barisSub[i]
    const mulai = cocok.index
    const akhir = mulai + cocok[0].length
    isi = isi.slice(0, mulai) + `    { subjudul: ${JSON.stringify(data.subjudul[i])} },` + isi.slice(akhir)
  }

  const judulBaru = `  judul: ${JSON.stringify(data.judul)},`
  isi = isi.replace(/^ {2}judul: (".*"|'.*'),$/m, judulBaru)

  writeFileSync(berkas, isi)

  // Selaraskan peta outline supaya tetap jadi catatan posisi yang benar.
  if (petaOutline[slug] && petaOutline[slug].length === data.subjudul.length) {
    petaOutline[slug].forEach((item, i) => {
      item.judul = data.subjudul[i]
    })
  }

  diterapkan++
}

writeFileSync(join(akar, 'scripts/outline-artikel.json'), JSON.stringify(petaOutline, null, 2) + '\n')

const terlaluPanjang = Object.entries(peta)
  .filter(([, d]) => d.judul.length > 70)
  .map(([slug, d]) => `${slug}: ${d.judul.length} char`)

console.log(`diterapkan: ${diterapkan} artikel`)
if (terlaluPanjang.length) console.log('judul > 70 char:', JSON.stringify(terlaluPanjang))
if (masalah.length) {
  console.log('perlu dicek:')
  for (const m of masalah) console.log(' -', m)
  process.exit(1)
}
