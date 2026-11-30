// Katalog mobil baru yang dipasarkan resmi di Indonesia, dikelompokkan per jenis.
// Harga dalam juta rupiah, rentang OTR Jakarta per November 2026 (sumber: oto.com).
// `listrik: true` menandai mobil listrik baterai (BEV).
import { KATEGORI_MOBIL } from './tipe'

export const KATALOG_MOBIL = [
  // Toyota
  { merek: 'Toyota', model: 'Agya', kategori: 'hatchback', harga: [173.8, 263.4] },
  { merek: 'Toyota', model: 'Calya', kategori: 'mpv', harga: [170.2, 193.7] },
  { merek: 'Toyota', model: 'Avanza', kategori: 'mpv', harga: [244.2, 282.1] },
  { merek: 'Toyota', model: 'Veloz', kategori: 'mpv', harga: [297.2, 344.9] },
  { merek: 'Toyota', model: 'Veloz Hybrid EV', kategori: 'mpv', harga: [303, 385] },
  { merek: 'Toyota', model: 'Kijang Innova', kategori: 'mpv', harga: [417.8, 438.7] },
  { merek: 'Toyota', model: 'Kijang Innova Zenix', kategori: 'mpv', harga: [437.7, 484.1] },
  { merek: 'Toyota', model: 'Kijang Innova Zenix Hybrid EV', kategori: 'mpv', harga: [475.4, 626.9] },
  { merek: 'Toyota', model: 'Voxy', kategori: 'mpv', harga: [632.7] },
  { merek: 'Toyota', model: 'Alphard', kategori: 'mpv', harga: [1288, 1737] },
  { merek: 'Toyota', model: 'Vellfire HEV', kategori: 'mpv', harga: [1873] },
  { merek: 'Toyota', model: 'Raize', kategori: 'crossover', harga: [243.5, 317.1] },
  { merek: 'Toyota', model: 'Rush', kategori: 'suv', harga: [290.1, 316.3] },
  { merek: 'Toyota', model: 'Yaris Cross', kategori: 'crossover', harga: [359.7, 458.2] },
  { merek: 'Toyota', model: 'Fortuner', kategori: 'suv', harga: [583.7, 789.6] },
  { merek: 'Toyota', model: 'Corolla Cross', kategori: 'crossover', harga: [605.5, 646.5] },
  { merek: 'Toyota', model: 'Urban Cruiser', kategori: 'suv', harga: [759] },
  { merek: 'Toyota', model: 'RAV4 PHEV', kategori: 'suv', harga: [1150] },
  { merek: 'Toyota', model: 'bZ4X', kategori: 'suv', harga: [1190], listrik: true },
  { merek: 'Toyota', model: 'Land Cruiser', kategori: 'suv', harga: [2635, 2716] },
  { merek: 'Toyota', model: 'Land Cruiser Hybrid EV', kategori: 'suv', harga: [2716, 2816] },
  { merek: 'Toyota', model: 'Yaris', kategori: 'hatchback', harga: [347.4, 354.3] },
  { merek: 'Toyota', model: 'Prius HEV', kategori: 'hatchback', harga: [707.1] },
  { merek: 'Toyota', model: 'GR Yaris', kategori: 'hatchback', harga: [1170, 1222] },
  { merek: 'Toyota', model: 'GR Corolla', kategori: 'hatchback', harga: [1380, 1430] },
  { merek: 'Toyota', model: 'Vios', kategori: 'sedan', harga: [375.8, 389.2] },
  { merek: 'Toyota', model: 'Vios Hybrid EV', kategori: 'sedan', harga: [460, 464] },
  { merek: 'Toyota', model: 'Corolla Altis', kategori: 'sedan', harga: [585.8, 646.6] },
  { merek: 'Toyota', model: 'Camry', kategori: 'sedan', harga: [856.2] },
  { merek: 'Toyota', model: 'Camry HEV', kategori: 'sedan', harga: [977.2] },
  { merek: 'Toyota', model: 'Hilux Rangga', kategori: 'pickup', harga: [194.3, 309.6] },
  { merek: 'Toyota', model: 'Hilux', kategori: 'pickup', harga: [416.8, 574.2] },
  { merek: 'Toyota', model: 'Hilux Battery EV', kategori: 'pickup', harga: [1019], listrik: true },
  { merek: 'Toyota', model: 'Hiace', kategori: 'van', harga: [575.4, 678.8] },
  { merek: 'Toyota', model: 'GR 86', kategori: 'sport', harga: [1052, 1092] },
  { merek: 'Toyota', model: 'GR Supra', kategori: 'sport', harga: [2188] },

  // Honda
  { merek: 'Honda', model: 'Brio', kategori: 'hatchback', harga: [170.4, 264.1] },
  { merek: 'Honda', model: 'City Hatchback', kategori: 'hatchback', harga: [384.5] },
  { merek: 'Honda', model: 'Civic Type R', kategori: 'hatchback', harga: [1446] },
  { merek: 'Honda', model: 'WR-V', kategori: 'crossover', harga: [285.1, 322.1] },
  { merek: 'Honda', model: 'BRV', kategori: 'suv', harga: [302.1, 376.2] },
  { merek: 'Honda', model: 'HRV', kategori: 'crossover', harga: [388.6, 489] },
  { merek: 'Honda', model: 'CR-V', kategori: 'suv', harga: [777, 827.8] },
  { merek: 'Honda', model: 'City', kategori: 'sedan', harga: [402] },
  { merek: 'Honda', model: 'Civic RS', kategori: 'sedan', harga: [699] },
  { merek: 'Honda', model: 'Accord', kategori: 'sedan', harga: [970.9] },
  { merek: 'Honda', model: 'StepWGN e:HEV', kategori: 'mpv', harga: [637.8] },
  { merek: 'Honda', model: 'Prelude', kategori: 'sport', harga: [974.9] },

  // Daihatsu
  { merek: 'Daihatsu', model: 'Ayla', kategori: 'hatchback', harga: [143, 198.9] },
  { merek: 'Daihatsu', model: 'Sirion', kategori: 'hatchback', harga: [228.85] },
  { merek: 'Daihatsu', model: 'Sigra', kategori: 'mpv', harga: [144.4, 191.9] },
  { merek: 'Daihatsu', model: 'Xenia', kategori: 'mpv', harga: [231.45, 287.15] },
  { merek: 'Daihatsu', model: 'Rocky', kategori: 'crossover', harga: [216.95, 294.35] },
  { merek: 'Daihatsu', model: 'Rocky Hybrid', kategori: 'crossover', harga: [299.85] },
  { merek: 'Daihatsu', model: 'Terios', kategori: 'suv', harga: [251.95, 318.15] },
  { merek: 'Daihatsu', model: 'Gran Max PU', kategori: 'pickup', harga: [181.45] },
  { merek: 'Daihatsu', model: 'Gran Max MB', kategori: 'van', harga: [173.8] },
  { merek: 'Daihatsu', model: 'Luxio', kategori: 'van', harga: [263.25] },

  // Mitsubishi
  { merek: 'Mitsubishi', model: 'Xpander', kategori: 'mpv', harga: [274.5, 348] },
  { merek: 'Mitsubishi', model: 'Xpander Cross', kategori: 'mpv', harga: [348, 374] },
  { merek: 'Mitsubishi', model: 'XForce', kategori: 'crossover', harga: [390, 445] },
  { merek: 'Mitsubishi', model: 'Destinator', kategori: 'suv', harga: [402, 517] },
  { merek: 'Mitsubishi', model: 'Pajero Sport', kategori: 'suv', harga: [591, 794] },
  { merek: 'Mitsubishi', model: 'Pajero Sport Elite', kategori: 'suv', harga: [666.75] },
  { merek: 'Mitsubishi', model: 'L300', kategori: 'pickup', harga: [246.2, 251.2] },
  { merek: 'Mitsubishi', model: 'Triton', kategori: 'pickup', harga: [340, 571.5] },
  { merek: 'Mitsubishi', model: 'L100 EV', kategori: 'van', harga: [323.3], listrik: true },

  // Nissan
  { merek: 'Nissan', model: 'Livina', kategori: 'mpv', harga: [320] },
  { merek: 'Nissan', model: 'Serena', kategori: 'mpv', harga: [545.8] },
  { merek: 'Nissan', model: 'Serena e-Power', kategori: 'mpv', harga: [655] },
  { merek: 'Nissan', model: 'Magnite', kategori: 'crossover', harga: [300] },
  { merek: 'Nissan', model: 'Kicks e-Power', kategori: 'crossover', harga: [519] },
  { merek: 'Nissan', model: 'X Trail', kategori: 'suv', harga: [576] },
  { merek: 'Nissan', model: 'Terra', kategori: 'suv', harga: [749.9] },
  { merek: 'Nissan', model: 'X-Trail e-Power', kategori: 'suv', harga: [795] },
  { merek: 'Nissan', model: 'Leaf', kategori: 'hatchback', harga: [740], listrik: true },

  // Suzuki
  { merek: 'Suzuki', model: 'S-Presso', kategori: 'hatchback', harga: [172.6, 182.6] },
  { merek: 'Suzuki', model: 'Baleno', kategori: 'hatchback', harga: [290.1] },
  { merek: 'Suzuki', model: 'Ertiga', kategori: 'mpv', harga: [236.1, 270.7] },
  { merek: 'Suzuki', model: 'Ertiga Smart Hybrid', kategori: 'mpv', harga: [274.9, 298.8] },
  { merek: 'Suzuki', model: 'XL7', kategori: 'mpv', harga: [274.3, 327.7] },
  { merek: 'Suzuki', model: 'Fronx', kategori: 'crossover', harga: [259, 321.9] },
  { merek: 'Suzuki', model: 'Grand Vitara', kategori: 'crossover', harga: [399.35, 402.35] },
  { merek: 'Suzuki', model: 'Jimny', kategori: 'suv', harga: [456.8, 473.5] },
  { merek: 'Suzuki', model: 'Jimny 5 Door', kategori: 'suv', harga: [474.8, 491.5] },
  { merek: 'Suzuki', model: 'e-Vitara', kategori: 'suv', harga: [755, 758], listrik: true },
  { merek: 'Suzuki', model: 'Carry', kategori: 'pickup', harga: [170.7, 179.6] },
  { merek: 'Suzuki', model: 'APV Arena', kategori: 'van', harga: [243.7] },

  // KIA
  { merek: 'KIA', model: 'Carens', kategori: 'mpv', harga: [299, 379] },
  { merek: 'KIA', model: 'Carnival', kategori: 'mpv', harga: [960, 1179] },
  { merek: 'KIA', model: 'Sonet', kategori: 'crossover', harga: [263, 313] },
  { merek: 'KIA', model: 'Seltos 2026', kategori: 'crossover', harga: [359, 469] },
  { merek: 'KIA', model: 'EV9', kategori: 'suv', harga: [1568, 1985], listrik: true },

  // Mazda
  { merek: 'Mazda', model: '2', kategori: 'hatchback', harga: [371.1] },
  { merek: 'Mazda', model: '3 Hatchback', kategori: 'hatchback', harga: [588.8] },
  { merek: 'Mazda', model: '2 Sedan', kategori: 'sedan', harga: [371.1] },
  { merek: 'Mazda', model: '3 Sedan', kategori: 'sedan', harga: [588.8] },
  { merek: 'Mazda', model: '6E', kategori: 'sedan', harga: [850], listrik: true },
  { merek: 'Mazda', model: 'CX-3', kategori: 'crossover', harga: [402.5, 571.6] },
  { merek: 'Mazda', model: 'CX-5', kategori: 'suv', harga: [599, 689.9] },
  { merek: 'Mazda', model: 'CX-30', kategori: 'crossover', harga: [689.9] },
  { merek: 'Mazda', model: 'CX-60', kategori: 'suv', harga: [720, 1189] },
  { merek: 'Mazda', model: 'CX-8', kategori: 'suv', harga: [828.8] },
  { merek: 'Mazda', model: 'MX-30', kategori: 'suv', harga: [860], listrik: true },
  { merek: 'Mazda', model: 'CX 9', kategori: 'suv', harga: [955.5, 1036] },
  { merek: 'Mazda', model: 'CX-80', kategori: 'suv', harga: [1200] },
  { merek: 'Mazda', model: 'MX 5 RF', kategori: 'sport', harga: [954.8, 964.8] },

  // Hyundai
  { merek: 'Hyundai', model: 'Stargazer Cartenz', kategori: 'mpv', harga: [241.4, 318] },
  { merek: 'Hyundai', model: 'Stargazer', kategori: 'mpv', harga: [258.2, 331.9] },
  { merek: 'Hyundai', model: 'Stargazer Cartenz X', kategori: 'mpv', harga: [350, 385] },
  { merek: 'Hyundai', model: 'Staria', kategori: 'mpv', harga: [954.8, 1096] },
  { merek: 'Hyundai', model: 'Creta', kategori: 'crossover', harga: [307.8, 521] },
  { merek: 'Hyundai', model: 'Venue', kategori: 'suv', harga: [340] },
  { merek: 'Hyundai', model: 'Stargazer X', kategori: 'suv', harga: [347.75, 358.6] },
  { merek: 'Hyundai', model: 'Kona Electric', kategori: 'suv', harga: [565.25, 689.55], listrik: true },
  { merek: 'Hyundai', model: 'Tucson', kategori: 'suv', harga: [652, 766.6] },
  { merek: 'Hyundai', model: 'Santa Fe', kategori: 'suv', harga: [735.8, 932.4] },
  { merek: 'Hyundai', model: 'Palisade', kategori: 'suv', harga: [943.8, 1260] },
  { merek: 'Hyundai', model: 'Palisade Hybrid', kategori: 'suv', harga: [1134, 1408] },
  { merek: 'Hyundai', model: 'Ioniq 5', kategori: 'hatchback', harga: [809, 925.6], listrik: true },
  { merek: 'Hyundai', model: 'Ioniq 5 N', kategori: 'hatchback', harga: [1500], listrik: true },
  { merek: 'Hyundai', model: 'Ioniq 6', kategori: 'sedan', harga: [1237], listrik: true },

  // Wuling
  { merek: 'Wuling', model: 'Formo', kategori: 'mpv', harga: [155.7, 172.6] },
  { merek: 'Wuling', model: 'Formo S', kategori: 'mpv', harga: [167.8, 172.6] },
  { merek: 'Wuling', model: 'Confero S', kategori: 'mpv', harga: [177.7] },
  { merek: 'Wuling', model: 'Confero', kategori: 'mpv', harga: [181.3] },
  { merek: 'Wuling', model: 'Cortez S', kategori: 'mpv', harga: [280.2] },
  { merek: 'Wuling', model: 'Cortez', kategori: 'mpv', harga: [299.3] },
  { merek: 'Wuling', model: 'Cortez Darion EV', kategori: 'mpv', harga: [399, 459], listrik: true },
  { merek: 'Wuling', model: 'Cortez Darion PHEV', kategori: 'mpv', harga: [449, 499] },
  { merek: 'Wuling', model: 'Aira EV', kategori: 'hatchback', harga: [155, 175], listrik: true },
  { merek: 'Wuling', model: 'Air EV', kategori: 'hatchback', harga: [214, 307.5], listrik: true },
  { merek: 'Wuling', model: 'Binguo EV', kategori: 'hatchback', harga: [289, 319], listrik: true },
  { merek: 'Wuling', model: 'Alvez', kategori: 'suv', harga: [217, 303] },
  { merek: 'Wuling', model: 'Cloud EV', kategori: 'suv', harga: [299, 443], listrik: true },
  { merek: 'Wuling', model: 'Almaz RS', kategori: 'suv', harga: [388.5, 447.2] },
  { merek: 'Wuling', model: 'Eksion', kategori: 'suv', harga: [399, 499] },
  { merek: 'Wuling', model: 'Almaz Hybrid', kategori: 'suv', harga: [479] },
  { merek: 'Wuling', model: 'Formo Max', kategori: 'pickup', harga: [168, 176] },
  { merek: 'Wuling', model: 'Mitra EV', kategori: 'van', harga: [328, 378], listrik: true },

  // DFSK
  { merek: 'DFSK', model: 'Supercab', kategori: 'pickup', harga: [153.5, 166.5] },
  { merek: 'DFSK', model: 'Seres E1', kategori: 'hatchback', harga: [189, 219], listrik: true },
  { merek: 'DFSK', model: 'Gelora', kategori: 'van', harga: [201.9] },
  { merek: 'DFSK', model: 'Glory 560', kategori: 'suv', harga: [275.9] },
  { merek: 'DFSK', model: 'Glory i-Auto', kategori: 'suv', harga: [365.2] },
  { merek: 'DFSK', model: 'E5 Plus', kategori: 'suv', harga: [499], listrik: true },
  { merek: 'DFSK', model: 'Gelora Electric', kategori: 'van', harga: [582.1], listrik: true },

  // Chery
  { merek: 'Chery', model: 'Q', kategori: 'hatchback', harga: [239.9, 259.9] },
  { merek: 'Chery', model: 'Tiggo Cross', kategori: 'suv', harga: [264.5, 294.5] },
  { merek: 'Chery', model: 'Tiggo Cross Sport', kategori: 'suv', harga: [304.9] },
  { merek: 'Chery', model: 'Tiggo Cross CSH', kategori: 'suv', harga: [329.8] },
  { merek: 'Chery', model: 'C5', kategori: 'suv', harga: [324.9, 399.9] },
  { merek: 'Chery', model: 'Tiggo 8', kategori: 'suv', harga: [362.5, 402.5] },
  { merek: 'Chery', model: 'Tiggo 7 PRO', kategori: 'suv', harga: [369.5, 437] },
  { merek: 'Chery', model: 'E5', kategori: 'suv', harga: [379.9, 419.9], listrik: true },
  { merek: 'Chery', model: 'Tiggo 8 CSH', kategori: 'suv', harga: [449.9, 569.9] },
  { merek: 'Chery', model: 'Tiggo 8 PRO', kategori: 'suv', harga: [528.5, 558.5] },
  { merek: 'Chery', model: 'J6', kategori: 'suv', harga: [555.5, 645.5], listrik: true },
  { merek: 'Chery', model: 'Tiggo 8 PRO MAX', kategori: 'suv', harga: [578.5, 638.5] },
  { merek: 'Chery', model: 'Tiggo 9 CSH', kategori: 'suv', harga: [739.9] },

  // BYD
  { merek: 'BYD', model: 'Atto 1', kategori: 'hatchback', harga: [210, 245], listrik: true },
  { merek: 'BYD', model: 'Dolphin', kategori: 'hatchback', harga: [369, 429], listrik: true },
  { merek: 'BYD', model: 'Atto 3', kategori: 'suv', harga: [415], listrik: true },
  { merek: 'BYD', model: 'Sealion 7', kategori: 'suv', harga: [629, 719], listrik: true },
  { merek: 'BYD', model: 'M6 DM', kategori: 'mpv', harga: [298, 390] },
  { merek: 'BYD', model: 'M6', kategori: 'mpv', harga: [395, 433], listrik: true },
  { merek: 'BYD', model: 'Denza D9', kategori: 'mpv', harga: [1080], listrik: true },
  { merek: 'BYD', model: 'Seal', kategori: 'sedan', harga: [639, 750], listrik: true },
  { merek: 'BYD', model: 'Denza Z9 GT', kategori: 'sport', harga: [2250], listrik: true },

  // BMW
  { merek: 'BMW', model: '2 Series Gran Coupe', kategori: 'sedan', harga: [1052] },
  { merek: 'BMW', model: '3 Series Sedan', kategori: 'sedan', harga: [1210, 1320] },
  { merek: 'BMW', model: 'i4', kategori: 'sedan', harga: [1841], listrik: true },
  { merek: 'BMW', model: '5 Series Sedan', kategori: 'sedan', harga: [1513] },
  { merek: 'BMW', model: '3 Series Touring', kategori: 'sedan', harga: [1515] },
  { merek: 'BMW', model: 'i5', kategori: 'sedan', harga: [2225, 2830], listrik: true },
  { merek: 'BMW', model: 'i5 Touring', kategori: 'sedan', harga: [2275], listrik: true },
  { merek: 'BMW', model: '7 Series Sedan', kategori: 'sedan', harga: [2724] },
  { merek: 'BMW', model: 'i7', kategori: 'sedan', harga: [3429], listrik: true },
  { merek: 'BMW', model: 'X1', kategori: 'suv', harga: [1029] },
  { merek: 'BMW', model: 'iX1', kategori: 'suv', harga: [1379], listrik: true },
  { merek: 'BMW', model: 'X3', kategori: 'suv', harga: [1574] },
  { merek: 'BMW', model: 'X4', kategori: 'suv', harga: [1783] },
  { merek: 'BMW', model: 'X5', kategori: 'suv', harga: [2058] },
  { merek: 'BMW', model: 'iX3', kategori: 'suv', harga: [2269], listrik: true },
  { merek: 'BMW', model: 'X6', kategori: 'suv', harga: [2466] },
  { merek: 'BMW', model: 'iX', kategori: 'suv', harga: [2639], listrik: true },
  { merek: 'BMW', model: 'X3 M', kategori: 'suv', harga: [2583] },
  { merek: 'BMW', model: 'X4 M', kategori: 'suv', harga: [2598] },
  { merek: 'BMW', model: 'X7', kategori: 'suv', harga: [2875] },
  { merek: 'BMW', model: 'XM', kategori: 'suv', harga: [3776, 7966] },
  { merek: 'BMW', model: '2 Series Coupe', kategori: 'sport', harga: [1423] },
  { merek: 'BMW', model: '4 Series Coupe', kategori: 'sport', harga: [1685] },
  { merek: 'BMW', model: 'Z4', kategori: 'convertible', harga: [1850, 2110] },
  { merek: 'BMW', model: '4 Series Convertible', kategori: 'convertible', harga: [1941] },
  { merek: 'BMW', model: 'M2 Coupe', kategori: 'sport', harga: [2080, 2240] },
  { merek: 'BMW', model: 'M4 Coupe', kategori: 'sport', harga: [2875, 3512] },
  { merek: 'BMW', model: 'M3 Touring', kategori: 'sport', harga: [2880] },
  { merek: 'BMW', model: 'M4 Convertible', kategori: 'convertible', harga: [3263] },

  // Mercedes-Benz
  { merek: 'Mercedes-Benz', model: 'A-Class Sedan', kategori: 'sedan', harga: [1030, 1405] },
  { merek: 'Mercedes-Benz', model: 'C-Class Sedan', kategori: 'sedan', harga: [1250, 3300] },
  { merek: 'Mercedes-Benz', model: 'CLA-Class', kategori: 'sedan', harga: [1250, 2185] },
  { merek: 'Mercedes-Benz', model: 'E-Class', kategori: 'sedan', harga: [1585, 1830] },
  { merek: 'Mercedes-Benz', model: 'CLS-Class', kategori: 'sedan', harga: [2330] },
  { merek: 'Mercedes-Benz', model: 'EQE', kategori: 'sedan', harga: [2415], listrik: true },
  { merek: 'Mercedes-Benz', model: 'S-Class', kategori: 'sedan', harga: [3365] },
  { merek: 'Mercedes-Benz', model: 'EQS', kategori: 'sedan', harga: [3135, 4110], listrik: true },
  { merek: 'Mercedes-Benz', model: 'A-Class', kategori: 'hatchback', harga: [1790] },
  { merek: 'Mercedes-Benz', model: 'GLA', kategori: 'suv', harga: [1150, 1490] },
  { merek: 'Mercedes-Benz', model: 'GLB-Class', kategori: 'suv', harga: [1310] },
  { merek: 'Mercedes-Benz', model: 'EQA', kategori: 'suv', harga: [1570], listrik: true },
  { merek: 'Mercedes-Benz', model: 'EQB', kategori: 'suv', harga: [1665, 1720], listrik: true },
  { merek: 'Mercedes-Benz', model: 'GLC-Class', kategori: 'suv', harga: [1740, 2750] },
  { merek: 'Mercedes-Benz', model: 'GLE-Class', kategori: 'suv', harga: [2270, 3550] },
  { merek: 'Mercedes-Benz', model: 'EQE SUV', kategori: 'suv', harga: [2925], listrik: true },
  { merek: 'Mercedes-Benz', model: 'GLS-Class', kategori: 'suv', harga: [3185, 5525] },
  { merek: 'Mercedes-Benz', model: 'EQS SUV', kategori: 'suv', harga: [3805], listrik: true },
  { merek: 'Mercedes-Benz', model: 'G-Class Electric', kategori: 'suv', harga: [5900], listrik: true },
  { merek: 'Mercedes-Benz', model: 'G-Class', kategori: 'suv', harga: [7575] },
  { merek: 'Mercedes-Benz', model: 'Maybach GLS-Class', kategori: 'suv', harga: [9600] },
  { merek: 'Mercedes-Benz', model: 'V-Class', kategori: 'van', harga: [2290] },
  { merek: 'Mercedes-Benz', model: 'Sprinter', kategori: 'van', harga: [1225] },
  { merek: 'Mercedes-Benz', model: 'CLE Coupe', kategori: 'sport', harga: [2200] },
  { merek: 'Mercedes-Benz', model: 'AMG CLE', kategori: 'sport', harga: [3715] },
  { merek: 'Mercedes-Benz', model: 'SL-Class', kategori: 'convertible', harga: [3730] },
  { merek: 'Mercedes-Benz', model: 'AMG GT', kategori: 'sport', harga: [3900, 9800] },

  // MINI
  { merek: 'MINI', model: '3 Door', kategori: 'hatchback', harga: [914] },
  { merek: 'MINI', model: '5 Door', kategori: 'hatchback', harga: [935, 1223] },
  { merek: 'MINI', model: 'All New 5 Door', kategori: 'hatchback', harga: [1198] },
  { merek: 'MINI', model: 'Cooper', kategori: 'hatchback', harga: [1160] },
  { merek: 'MINI', model: 'Electric', kategori: 'hatchback', harga: [1046], listrik: true },
  { merek: 'MINI', model: 'Electric Cooper', kategori: 'hatchback', harga: [1169], listrik: true },
  { merek: 'MINI', model: 'Countryman', kategori: 'suv', harga: [1035] },
  { merek: 'MINI', model: 'New Countryman', kategori: 'suv', harga: [1172, 1679] },
  { merek: 'MINI', model: 'Electric Countryman', kategori: 'suv', harga: [1502], listrik: true },
  { merek: 'MINI', model: 'Electric Aceman', kategori: 'suv', harga: [1223], listrik: true },

  // Jeep
  { merek: 'Jeep', model: 'Wrangler', kategori: 'suv', harga: [2389] },

  // Subaru
  { merek: 'Subaru', model: 'Crosstrek', kategori: 'suv', harga: [579.5] },
  { merek: 'Subaru', model: 'Forester', kategori: 'suv', harga: [735.5] },
  { merek: 'Subaru', model: 'WRX', kategori: 'sedan', harga: [909.5, 994.5] },
  { merek: 'Subaru', model: 'WRX Wagon', kategori: 'sedan', harga: [1010, 1064] },
  { merek: 'Subaru', model: 'Outback', kategori: 'sedan', harga: [1025] },
  { merek: 'Subaru', model: 'BRZ', kategori: 'sport', harga: [920, 930] },

  // VinFast
  { merek: 'VinFast', model: 'VF 3', kategori: 'hatchback', harga: [230.13], listrik: true },
  { merek: 'VinFast', model: 'VF 5', kategori: 'suv', harga: [323.17], listrik: true },
  { merek: 'VinFast', model: 'VF 6', kategori: 'suv', harga: [385, 439.6], listrik: true },
  { merek: 'VinFast', model: 'VF 7', kategori: 'suv', harga: [499, 599], listrik: true },
  { merek: 'VinFast', model: 'VF e34', kategori: 'suv', harga: [411.86], listrik: true },
  { merek: 'VinFast', model: 'VF MPV 7', kategori: 'mpv', harga: [345, 420], listrik: true },
  { merek: 'VinFast', model: 'Limo Green', kategori: 'mpv', harga: [389], listrik: true },

  // MG
  { merek: 'MG', model: 'ZS Hybrid +', kategori: 'suv', harga: [299.9, 329.9] },
  { merek: 'MG', model: 'S5 EV', kategori: 'suv', harga: [333.9, 455.9], listrik: true },
  { merek: 'MG', model: '4 EV', kategori: 'suv', harga: [345, 419], listrik: true },
  { merek: 'MG', model: 'ZS EV', kategori: 'suv', harga: [376, 417.5], listrik: true },
  { merek: 'MG', model: 'VS HEV', kategori: 'suv', harga: [392.9] },
  { merek: 'MG', model: 'HS', kategori: 'suv', harga: [460.8] },
  { merek: 'MG', model: '5 GT', kategori: 'sedan', harga: [407.9] },
  { merek: 'MG', model: 'Cyberster', kategori: 'convertible', harga: [1705], listrik: true },
]

// Label kategori untuk satu mobil.
export function labelKategori(key) {
  return KATEGORI_MOBIL.find((k) => k.key === key)?.label ?? key
}

// Angka rupiah ringkas: "170,2 jt" atau "1,288 miliar".
function nilai(n) {
  const angka = n >= 1000 ? n / 1000 : n
  const teks = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 3 }).format(angka)
  return `Rp ${teks} ${n >= 1000 ? 'miliar' : 'jt'}`
}

// Rentang harga satu model, mis. "Rp 170,2 jt – Rp 193,7 jt".
export function labelHarga(harga) {
  const [min, max] = harga
  return max && max !== min ? `${nilai(min)} – ${nilai(max)}` : nilai(min)
}

// Jumlah model per merek dan per kategori untuk label filter.
// Menerima katalog lain (mis. motor) sebagai argumen.
export function hitungPerMerek(katalog = KATALOG_MOBIL) {
  const hasil = {}
  for (const m of katalog) hasil[m.merek] = (hasil[m.merek] ?? 0) + 1
  return hasil
}

export function hitungPerKategori(katalog = KATALOG_MOBIL) {
  const hasil = {}
  for (const m of katalog) hasil[m.kategori] = (hasil[m.kategori] ?? 0) + 1
  return hasil
}
