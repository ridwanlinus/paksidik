// Data ringan tipe body/kategori merek untuk beranda, dipisah dari katalog
// (mobil.js/motor.js) agar bundel utama tidak ikut memuat ratusan model.

// Siluet tipe body (150×66) dari CDN oto.com untuk bagian beranda "Mobil
// Populer Berdasarkan Tipe Body". Kunci = kategori, nama berkas = nama di oto.
export const CDN_TIPE_BODY = 'https://imgcdn.oto.com/filter/mobil/'

export const GAMBAR_TIPE_BODY = {
  mpv: 'mpv.png',
  suv: 'suv.png',
  crossover: 'crossover.png',
  hatchback: 'hatchback.png',
  sedan: 'sedans.png',
  pickup: 'pickup-trucks.png',
  van: 'minivans.png',
  sport: 'coupe.png',
  convertible: 'convertibles.png',
}

export const KATEGORI_MOBIL = [
  { key: 'mpv', label: 'MPV', keterangan: 'Mobil keluarga 6–7 kursi' },
  { key: 'suv', label: 'SUV', keterangan: 'Posisi duduk tinggi, siap segala medan' },
  { key: 'crossover', label: 'Crossover', keterangan: 'SUV compact untuk perkotaan' },
  { key: 'hatchback', label: 'Hatchback', keterangan: 'Ringkas dan lincah di perkotaan' },
  { key: 'sedan', label: 'Sedan', keterangan: 'Bagasi terpisah, nyaman untuk perjalanan jauh' },
  { key: 'pickup', label: 'Pickup', keterangan: 'Bak terbuka untuk mengangkut barang' },
  { key: 'van', label: 'Van', keterangan: 'Angkutan penumpang atau barang' },
  { key: 'sport', label: 'Sport', keterangan: 'Coupe dan mobil performa tinggi' },
  { key: 'convertible', label: 'Convertible', keterangan: 'Atap terbuka untuk gaya berkendara' },
]

// Urutan merek berdasarkan popularitas penjualan wholesales Gaikindo 2025:
// Toyota 250.431, Daihatsu 130.677, Mitsubishi 71.781, Suzuki 66.345,
// Honda 56.500, BYD 46.711, Chery 19.391, Hyundai 19.007, Wuling 18.605,
// VinFast 10.886. Sisanya (MG, Mazda, KIA, BMW, dan seterusnya) bervolume
// kecil sehingga urutannya diperkirakan dari data ritel bulanan.
export const URUTAN_MEREK = [
  'Toyota',
  'Daihatsu',
  'Mitsubishi',
  'Suzuki',
  'Honda',
  'BYD',
  'Chery',
  'Hyundai',
  'Wuling',
  'VinFast',
  'MG',
  'Mazda',
  'KIA',
  'BMW',
  'Mercedes-Benz',
  'DFSK',
  'Nissan',
  'Subaru',
  'MINI',
  'Jeep',
]

export const KATEGORI_MOTOR = [
  { key: 'matic', label: 'Matic', keterangan: 'Skuter harian, dari 110 cc sampai maxi' },
  { key: 'bebek', label: 'Bebek', keterangan: 'Motor bebek dan cub klasik' },
  { key: 'sport', label: 'Sport', keterangan: 'Fairing dan super sport' },
  { key: 'naked', label: 'Naked', keterangan: 'Street bike dan cafe racer' },
  { key: 'trail', label: 'Trail', keterangan: 'Off-road dan dual sport' },
  { key: 'adventure', label: 'Adventure', keterangan: 'Touring adventure jarak jauh' },
  { key: 'cruiser', label: 'Cruiser', keterangan: 'Cruiser dan bobber' },
  { key: 'touring', label: 'Touring', keterangan: 'Touring kelas atas' },
  { key: 'bigbike', label: 'Big Bike', keterangan: 'Mesin besar 500 cc ke atas' },
]

// Siluet tipe motor (150×66) dari CDN oto.com untuk bagian beranda
// "Motor Populer Berdasarkan Tipe Motor". Kunci = kategori, nama berkas =
// nama tipe di oto.
export const CDN_TIPE_MOTOR = 'https://imgcdn.oto.com/filter/motor/'

export const GAMBAR_TIPE_MOTOR = {
  matic: 'scooter.png',
  bebek: 'moped.png',
  sport: 'sport.png',
  naked: 'street.png',
  trail: 'off-road.png',
  adventure: 'adventure-touring.png',
  cruiser: 'cruiser.png',
  touring: 'touring.png',
  bigbike: 'big-bike.png',
}

// Urutan merek berdasarkan popularitas penjualan di Indonesia: empat besar
// mengikuti wholesales AISI 2025 (Honda ±76–80%, Yamaha, Suzuki, Kawasaki),
// lalu pemain non-AISI terbesar (Vespa/Piaggio, Viar), motor listrik terlaris
// di katalog (Alva), dan sisanya.
export const URUTAN_MEREK_MOTOR = [
  'Honda',
  'Yamaha',
  'Suzuki',
  'Kawasaki',
  'Vespa',
  'Piaggio',
  'Viar',
  'Alva',
  'Benelli',
  'Aprilia',
  'Moto Guzzi',
  'Cleveland CycleWerks',
  'Morbidelli',
  'Benda',
  'Volta',
  'Gesits',
  'Selis',
  'Rakata',
  'Alessa',
  'Davigo',
  'Smoot',
]
