// Membuat dist/sitemap.xml dari rute publik dan daftar artikel.
// Dijalankan otomatis setelah `vite build` (lihat package.json).

import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { daftarArtikel } from '../src/artikel/daftar.js'

const ASAL = 'https://lease.najco.id'
const akar = join(dirname(fileURLToPath(import.meta.url)), '..')

const halaman = [
  { jalur: '/', prioritas: '1.0', ubah: 'weekly' },
  { jalur: '/unit-baru', prioritas: '0.9', ubah: 'weekly' },
  { jalur: '/layanan', prioritas: '0.8', ubah: 'monthly' },
  { jalur: '/pembiayaan', prioritas: '0.8', ubah: 'monthly' },
  { jalur: '/artikel', prioritas: '0.7', ubah: 'daily' },
  { jalur: '/tentang', prioritas: '0.5', ubah: 'monthly' },
]

function barisUrl({ jalur, prioritas, ubah, terakhir }) {
  return [
    '  <url>',
    `    <loc>${ASAL}${jalur}</loc>`,
    terakhir ? `    <lastmod>${terakhir}</lastmod>` : '',
    `    <changefreq>${ubah}</changefreq>`,
    `    <priority>${prioritas}</priority>`,
    '  </url>',
  ]
    .filter(Boolean)
    .join('\n')
}

const urls = halaman.map((h) => barisUrl(h))

for (const artikel of daftarArtikel) {
  urls.push(
    barisUrl({
      jalur: `/artikel/${artikel.slug}`,
      prioritas: '0.6',
      ubah: 'yearly',
      terakhir: artikel.iso,
    }),
  )
}

const isi = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls,
  '</urlset>',
  '',
].join('\n')

writeFileSync(join(akar, 'dist/sitemap.xml'), isi)
console.log(`→ dist/sitemap.xml (${halaman.length + daftarArtikel.length} URL)`)
