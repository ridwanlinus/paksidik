// Enam unit terlaris per jenis untuk bagian beranda "… Terpopuler Saat Ini".
// Data diambil dari katalog (harga OTR Jakarta) dan peta warna di gambar.js,
// tapi disalin kecil di sini supaya beranda tidak menarik seluruh peta warna
// (ratusan model) ke bundel utamanya. Urutan mengikuti wholesales Gaikindo 2025
// untuk mobil dan model skutik terlaris untuk motor.
export const CDN_FOTO_WARNA = 'https://imgcdn.oto.com/medium/gallery/color/'

export const MOBIL_POPULER = [
  {
    merek: 'Toyota',
    model: 'Kijang Innova Zenix',
    kategori: 'MPV',
    harga: [437.7, 484.1],
    warna: [
      ['Silver Metallic', '38/2685/toyota-innova-zenix-color-633339.jpg'],
      ['Attitude Black', '38/2685/toyota-innova-zenix-color-553484.jpg'],
      ['Platinum White Pearl', '38/2685/toyota-innova-zenix-color-139900.jpg'],
    ],
  },
  {
    merek: 'Toyota',
    model: 'Avanza',
    kategori: 'MPV',
    harga: [244.2, 282.1],
    warna: [
      ['White', '38/1654/toyota-avanza-color-856858.jpg'],
      ['Grey Metallic', '38/1654/toyota-avanza-color-994926.jpg'],
      ['Silver Mica Metallic', '38/1654/toyota-avanza-color-681312.jpg'],
      ['Black Metallic', '38/1654/toyota-avanza-color-523617.jpg'],
      ['Purplish Silver', '38/1654/toyota-avanza-color-993812.jpg'],
    ],
  },
  {
    merek: 'Daihatsu',
    model: 'Sigra',
    kategori: 'MPV',
    harga: [144.4, 191.9],
    warna: [
      ['Dark Grey Metallic', '7/2234/daihatsu-sigra-color-417731.jpg'],
      ['Glittering Silver', '7/2234/daihatsu-sigra-color-730476.jpg'],
      ['Orange Metallic', '7/2234/daihatsu-sigra-color-890223.jpg'],
      ['Icy White Solid', '7/2234/daihatsu-sigra-color-539569.jpg'],
      ['Ultra Black Solid', '7/2234/daihatsu-sigra-color-254722.jpg'],
    ],
  },
  {
    merek: 'Honda',
    model: 'Brio',
    kategori: 'Hatchback',
    harga: [170.4, 264.1],
    warna: [
      ['Crystal Black Pearl', '14/1995/honda-brio-color-131688.jpg'],
      ['Taffeta White', '14/1995/honda-brio-color-542376.jpg'],
      ['Rally Red', '14/1995/honda-brio-color-202487.jpg'],
      ['Phoenix Orange Pearl', '14/1995/honda-brio-color-873560.jpg'],
      ['Meteoroid Gray Metallic', '14/1995/honda-brio-color-868945.jpg'],
    ],
  },
  {
    merek: 'Toyota',
    model: 'Calya',
    kategori: 'MPV',
    harga: [170.2, 193.7],
    warna: [
      ['Black', '38/2233/toyota-calya-color-918913.jpg'],
      ['White', '38/2233/toyota-calya-color-604838.jpg'],
      ['Red', '38/2233/toyota-calya-color-858685.jpg'],
      ['Orange Metallic', '38/2233/toyota-calya-color-171733.jpg'],
      ['Grey Metallic', '38/2233/toyota-calya-color-605919.jpg'],
    ],
  },
  {
    merek: 'Mitsubishi',
    model: 'Xpander',
    kategori: 'MPV',
    harga: [274.5, 348],
    warna: [
      ['Jet Black Metallic', '28/1635/mitsubishi-xpander-color-263690.jpg'],
      ['Graphite Grey Metallic', '28/1635/mitsubishi-xpander-color-539261.jpg'],
      ['Quartz White Pearl', '28/1635/mitsubishi-xpander-color-415648.jpg'],
      ['Blade Silver', '28/1635/mitsubishi-xpander-color-800212.jpg'],
      ['Diamond Red', '28/1635/mitsubishi-xpander-color-720296.jpg'],
    ],
  },
]

export const MOTOR_POPULER = [
  {
    merek: 'Honda',
    model: 'Beat',
    kategori: 'Matic',
    harga: [18.98, 20.38],
    warna: [
      ['Deluxe Black', '73/2270/honda-beat-esp-color-205058.jpg'],
      ['Funk Red Black', '73/2270/honda-beat-esp-color-974356.jpg'],
      ['Deluxe Matte Black', '73/2270/honda-beat-esp-color-198811.jpg'],
      ['Deluxe Matte Blue', '73/2270/honda-beat-esp-color-690947.jpg'],
      ['Deluxe Matte Green', '73/2270/honda-beat-esp-color-319542.jpg'],
    ],
  },
  {
    merek: 'Honda',
    model: 'Vario 125',
    kategori: 'Matic',
    harga: [24.45],
    warna: [
      ['Black', '73/987/honda-vario-125-esp-color-532934.jpg'],
      ['Red', '73/987/honda-vario-125-esp-color-580142.jpg'],
      ['Blue', '73/987/honda-vario-125-esp-color-448709.jpg'],
      ['Black-White', '73/987/honda-vario-125-esp-color-271013.jpg'],
      ['Mint', '73/987/honda-vario-125-esp-color-457369.jpg'],
    ],
  },
  {
    merek: 'Honda',
    model: 'Scoopy',
    kategori: 'Matic',
    harga: [22.88, 23.68],
    warna: [
      ['Energetic Red', '73/985/honda-scoopy-esp-color-223517.jpg'],
      ['Fashion Blue', '73/985/honda-scoopy-esp-color-997076.jpg'],
      ['Prestige Black', '73/985/honda-scoopy-esp-color-123949.jpg'],
      ['Prestige White', '73/985/honda-scoopy-esp-color-279822.jpg'],
      ['Stylish Red', '73/985/honda-scoopy-esp-color-768616.jpg'],
    ],
  },
  {
    merek: 'Yamaha',
    model: 'Fazzio',
    kategori: 'Matic',
    harga: [23.05],
    warna: [
      ['Black', '84/2527/yamaha-fazzio-color-183905.jpg'],
      ['White', '84/2527/yamaha-fazzio-color-391490.jpg'],
      ['Yellow', '84/2527/yamaha-fazzio-color-753870.jpg'],
      ['Green', '84/2527/yamaha-fazzio-color-891168.jpg'],
      ['Red', '84/2527/yamaha-fazzio-color-581970.jpg'],
    ],
  },
  {
    merek: 'Honda',
    model: 'PCX160',
    kategori: 'Matic',
    harga: [32.67],
    warna: [
      ['Exceptional Black', '73/1895/honda-pcx-color-911940.jpg'],
      ['Exceptional Matte Silver', '73/1895/honda-pcx-color-610227.jpg'],
      ['Exceptional Red', '73/1895/honda-pcx-color-395583.jpg'],
      ['Exceptional White', '73/1895/honda-pcx-color-218277.jpg'],
      ['Phenomenal Matte Red', '73/1895/honda-pcx-color-968738.jpg'],
    ],
  },
  {
    merek: 'Yamaha',
    model: 'Aerox Connected',
    kategori: 'Matic',
    harga: [31.31],
    warna: [
      ['Prestige Silver', '84/2352/yamaha-aerox-connected-color-379345.jpg'],
      ['Signature Black', '84/2352/yamaha-aerox-connected-color-261652.jpg'],
    ],
  },
]

// Warna titik swatch berdasarkan kata kunci nama warna (fallback abu-abu).
const PALET = [
  ['white', '#f6f6f6'],
  ['black', '#23262a'],
  ['silver', '#c3c7cb'],
  ['grey', '#8d9297'],
  ['gray', '#8d9297'],
  ['red', '#cf2b2b'],
  ['maroon', '#7c2230'],
  ['burgundy', '#6d2333'],
  ['blue', '#2457c5'],
  ['navy', '#1c2a4a'],
  ['green', '#2f8b57'],
  ['mint', '#9fe0c4'],
  ['yellow', '#e8c53a'],
  ['orange', '#e1772a'],
  ['brown', '#7a5230'],
  ['beige', '#e3d3b4'],
  ['cream', '#f0e8d6'],
  ['gold', '#c8a44a'],
  ['bronze', '#9c6b3f'],
  ['purple', '#6d3fa0'],
  ['pink', '#e79ab5'],
  ['magenta', '#b53a86'],
  ['cyan', '#35b3b8'],
  ['turquoise', '#35b3b8'],
]

export function hexWarna(nama) {
  const teks = String(nama).toLowerCase()
  const cocok = PALET.find(([kata]) => teks.includes(kata))
  return cocok ? cocok[1] : '#9aa3ad'
}

// "Rp 244,2 – 282,1 jt" dari rentang harga katalog (dalam juta rupiah).
export function labelHarga(harga) {
  const angka = (n) => n.toLocaleString('id-ID', { maximumFractionDigits: 1 })
  if (harga.length > 1) return `Rp ${angka(harga[0])}–${angka(harga[1])} jt`
  return `Rp ${angka(harga[0])} jt`
}
