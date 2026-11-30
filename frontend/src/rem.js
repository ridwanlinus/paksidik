// Status pengereman (ABS) untuk setiap model motor di katalog.
// Sumber: daftar varian yang dipasarkan (varian berlabel ABS pada halaman model di oto.com)
// ditambah model yang seluruh variannya sudah memakai ABS sebagai standar.
// Model yang tidak tercantum di sini dipasarkan tanpa ABS (Non-ABS).

// Model yang tersedia dalam dua tipe: versi ABS dan versi non-ABS (CBS/standar).
const KEDUANYA = [
  'Honda|PCX160',
  'Honda|Stylo 160',
  'Honda|Vario 160',
  'Honda|ADV 160',
  'Honda|CBR150R',
  'Honda|Vario Evo 160',
  'Yamaha|Nmax Connected',
  'Yamaha|R15 Connected',
  'Yamaha|Lexi LX 155',
  'Yamaha|YZF R25',
  'Yamaha|Aerox Alpha',
  'Suzuki|GSX R150',
  'Kawasaki|Ninja ZX-25R',
  'Kawasaki|Ninja 250',
  'Vespa|Sprint',
]

// Model yang hanya dijual dalam tipe ABS.
const ABS_SAJA = [
  // Honda
  'Honda|Forza 250',
  'Honda|CB650R',
  'Honda|Rebel',
  'Honda|CB500X',
  'Honda|CBR1000RR-R',
  'Honda|XL750 Transalp',
  'Honda|CRF1100L Africa Twin',
  'Honda|Goldwing',
  'Honda|Rebel 1100',
  // Yamaha
  'Yamaha|Aerox Connected ABS',
  'Yamaha|Nmax Turbo',
  'Yamaha|Xmax Connected',
  'Yamaha|Tmax',
  // Suzuki
  'Suzuki|Gixxer SF 250',
  'Suzuki|V-Strom 250 SX',
  // Kawasaki
  'Kawasaki|Z900',
  'Kawasaki|Z900 SE',
  'Kawasaki|Z900RS',
  'Kawasaki|Z900RS CAFE',
  'Kawasaki|Versys X 250',
  'Kawasaki|Versys 650',
  'Kawasaki|Versys 1000',
  'Kawasaki|Vulcan S',
  'Kawasaki|ELIMINATOR',
  'Kawasaki|Ninja ZX-6R ABS',
  'Kawasaki|Ninja ZX-25RR',
  'Kawasaki|Ninja ZX-4RR',
  'Kawasaki|Ninja ZX10-R',
  'Kawasaki|Ninja H2',
  'Kawasaki|Z1000',
  'Kawasaki|W800',
  'Kawasaki|MEGURO S1',
  'Kawasaki|KLE500',
  // Piaggio & Vespa
  'Piaggio|Medley',
  'Vespa|Primavera',
  'Vespa|GTS 150',
  'Vespa|GTS Super Tech 250',
  'Vespa|GTS 300 Super Tech',
  'Vespa|GTV',
  'Vespa|946 Snake',
  // Benelli
  'Benelli|TRK251',
  'Benelli|TRK 502X',
  'Benelli|Leoncino 250',
  'Benelli|Leoncino 500',
  'Benelli|502C',
  'Benelli|TNT 1130',
  'Benelli|TNT 600i',
  'Benelli|Imperiale 400',
  // Aprilia
  'Aprilia|RS 660',
  'Aprilia|Tuono 660',
  'Aprilia|Tuareg 660',
  'Aprilia|SR-GT 200',
  'Aprilia|SR-GT SPORT 200',
  'Aprilia|SR-GT Replica',
  // Moto Guzzi
  'Moto Guzzi|V100 Mandello',
  'Moto Guzzi|V85 TT Travel',
  'Moto Guzzi|V7 Stone',
  // Morbidelli & Benda
  'Morbidelli|T252X',
  'Morbidelli|T1002VX',
  'Benda|NapoleonBob 250',
]

const STATUS = new Map([
  ...KEDUANYA.map((kunci) => [kunci, 'keduanya']),
  ...ABS_SAJA.map((kunci) => [kunci, 'abs']),
])

const LABEL = {
  abs: 'ABS',
  non: 'Non-ABS',
  keduanya: 'ABS / Non-ABS',
}

// Mengembalikan tipe pengereman sebuah model motor.
export function tipeRem(merek, model) {
  const kode = STATUS.get(`${merek}|${model}`) ?? 'non'
  return { kode, label: LABEL[kode], abs: kode !== 'non', nonAbs: kode !== 'abs' }
}
