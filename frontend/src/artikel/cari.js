// Pencarian artikel sederhana: setiap kata pada kueri harus muncul sebagai
// awal kata di judul, topik, atau ringkasan. Jadi "AC" tidak ikut mencocokkan
// "kaca" atau "racing", tapi tetap menemukan "AC mobil" dan "AC-nya".

function polaKata(kata) {
  const aman = kata.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`(^|[^\\p{L}\\p{N}])${aman}`, 'iu')
}

export function saringArtikel(daftar, kueri) {
  const kata = String(kueri || '')
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map(polaKata)

  if (!kata.length) return daftar

  return daftar.filter((a) => {
    const teks = `${a.judul} ${a.topik || ''} ${a.ringkas || ''}`
    return kata.every((pola) => pola.test(teks))
  })
}
