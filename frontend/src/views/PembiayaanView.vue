<script setup>
import { onMounted, onUnmounted } from 'vue'
import SimulasiAngsuran from '../components/SimulasiAngsuran.vue'
import { cariArtikel } from '../artikel/daftar'
import { gambarUntuk } from '../artikel/gambar'
import { tautanWhatsApp, WA_TAMPILAN } from '../layanan'
import { ASAL_SITUS, pasangJsonLd, pasangMeta } from '../seo'

// Halaman layanan gadai BPKB: penjelasan, alur, syarat, dan pintu masuk pengajuan.
const gambar = gambarUntuk('syarat-gadai-bpkb')

const tautanSimulasi = tautanWhatsApp(
  'Halo, saya ingin simulasi pinjaman dana tunai dengan jaminan BPKB. Mohon info angsuran dan syaratnya.',
)

// Alur pengajuan empat langkah: isi form, konfirmasi, survei, lalu persetujuan.
const langkah = [
  {
    judul: 'Isi form pengajuan',
    isi: 'Lengkapi data diri Anda melalui form pengajuan: pilih motor atau mobil, lalu isi nama dan nomor telepon aktif.',
  },
  {
    judul: 'Konfirmasi data pengajuan',
    isi: 'Tim kami menghubungi Anda lewat WhatsApp untuk melakukan konfirmasi dan validasi data pengajuan.',
  },
  {
    judul: 'Survei',
    isi: 'Kendaraan dan dokumen disurvei untuk memastikan kelengkapan data serta validasi lebih lanjut atas pengajuan Anda.',
  },
  {
    judul: 'Persetujuan dan pencairan',
    isi: 'Setelah pengajuan disetujui, akad ditandatangani dan dana dicairkan — umumnya 1–3 hari kerja.',
  },
]

const dokumen = [
  'BPKB asli kendaraan',
  'STNK yang masih berlaku',
  'KTP dan Kartu Keluarga pemohon',
  'Foto kendaraan tampak depan, belakang, dan nomor rangka',
]

const ketentuan = [
  'Nama pada BPKB sebaiknya sama dengan nama pemohon; bila berbeda, siapkan surat kuasa atau dokumen pendukung kepemilikan.',
  'Kendaraan dalam kondisi layak jalan dan tidak sedang dijaminkan ke lembaga lain.',
  'NPWP diperlukan bila nilai pinjaman di atas ketentuan yang berlaku.',
]

const tanya = [
  {
    t: 'Bagaimana cara mengajukan pembiayaan BPKB?',
    j: 'Pilih Motor atau Mobil di halaman ini, isi nama dan nomor telepon, lalu kirim. Ringkasan pengajuan otomatis diteruskan ke WhatsApp tim kami untuk ditindaklanjuti.',
  },
  {
    t: 'Kendaraan apa yang bisa dijadikan jaminan?',
    j: 'BPKB motor dan mobil. Keduanya memakai alur pengajuan yang sama, hanya berbeda pada jenis kendaraan yang dipilih.',
  },
  {
    t: 'Dokumen apa yang perlu disiapkan?',
    j: 'BPKB asli, STNK yang masih berlaku, KTP dan Kartu Keluarga, serta foto kendaraan tampak depan, belakang, dan nomor rangka. Tim akan mengonfirmasi bila ada dokumen tambahan.',
  },
  {
    t: 'Berapa lama dana cair?',
    j: 'Setelah dokumen lengkap dan pengajuan disetujui, pencairan umumnya 1–3 hari kerja sesuai jadwal yang disepakati.',
  },
  {
    t: 'Bagaimana cara mengetahui besar angsuran?',
    j: 'Angsuran bergantung pada jumlah dana, tenor, dan biaya yang berlaku. Gunakan simulasi angsuran di halaman ini untuk perkiraan awal, lalu kirim data kendaraan dan rencana tenor lewat WhatsApp. Angka pastinya diberikan setelah penilaian.',
  },
]

// Artikel pendukung di bawah FAQ.
const slugBacaan = ['syarat-gadai-bpkb', 'hitung-angsuran']
const bacaan = slugBacaan.map((s) => cariArtikel(s)).filter(Boolean)

onMounted(() => {
  pasangMeta({
    judul: 'Dana Tunai — Pinjaman Jaminan BPKB Motor & Mobil | Gadai Cepat BPKB',
    deskripsi:
      'Dana Tunai Gadai Cepat BPKB: pinjaman dengan jaminan BPKB motor atau mobil, proses cepat, syarat ringan, tenor hingga 47 bulan dan pencairan hingga Rp200 juta. Ajukan online.',
    kanonikal: `${ASAL_SITUS}/pembiayaan`,
    gambar: gambar?.src,
  })
  pasangJsonLd('ld-faq-pembiayaan', {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: tanya.map(({ t, j }) => ({
      '@type': 'Question',
      name: t,
      acceptedAnswer: { '@type': 'Answer', text: j },
    })),
  })
})

onUnmounted(() => {
  document.getElementById('ld-faq-pembiayaan')?.remove()
})
</script>

<template>
  <div class="pembiayaan">
    <RouterLink to="/" class="kembali">← Beranda</RouterLink>

    <header class="hero">
      <span class="lencana">Diawasi OJK</span>
      <h1>Dana Tunai</h1>
      <p>
        Dana Tunai memberikan kemudahan pinjaman dana tunai dengan jaminan BPKB motor atau mobil.
        Nikmati proses cepat, syarat ringan, serta pilihan tenor fleksibel. Khusus jaminan BPKB
        mobil, tenor hingga 47 bulan dan pencairan dana hingga Rp200 juta.
      </p>
      <p class="hero-ajakan">
        Ajukan Dana Tunai sekarang dan wujudkan kebutuhan finansialmu!
      </p>
      <div class="hero-aksi">
        <a href="#pilihan" class="tombol tombol-utama">Ajukan Sekarang</a>
        <a href="#simulasi" class="tombol tombol-kaca">Simulasi angsuran</a>
      </div>
    </header>

    <div class="ringkas">
      <figure v-if="gambar" class="gambar-pembiayaan">
        <img
          :src="gambar.src"
          :alt="gambar.alt"
          width="1200"
          height="800"
          fetchpriority="high"
        />
        <figcaption>
          Foto:
          <a :href="gambar.kredit.url" target="_blank" rel="noopener">{{ gambar.kredit.nama }}</a>
          /
          <a :href="gambar.kredit.url" target="_blank" rel="noopener">Pexels</a>
        </figcaption>
      </figure>

      <section id="pilihan" class="bagian pilih-jaminan">
        <h2>Pilihan Pinjaman Dana Tunai</h2>
        <p class="pengantar">
          Pilih jaminan BPKB motor atau mobil, lalu lanjutkan pengajuan.
        </p>
        <div class="pilihan">
        <RouterLink
          :to="{ name: 'ajukan', params: { kategori: 'bpkb', jenis: 'motor' } }"
          class="pilihan-item"
        >
          <span class="pilihan-ikon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="5.5" cy="16.5" r="3" />
              <circle cx="18.5" cy="16.5" r="3" />
              <path d="M5.5 16.5h5l3-6h3.5" />
              <path d="M9.5 10.5h4.5" />
              <path d="M15.5 7.5h2.5" />
            </svg>
          </span>
          <span class="pilihan-isi">
            <strong>BPKB motor</strong>
            <span>Dana tunai dengan jaminan BPKB sepeda motor, proses cepat dan syarat ringan.</span>
            <span class="panah">Ajukan Sekarang →</span>
          </span>
        </RouterLink>
        <RouterLink
          :to="{ name: 'ajukan', params: { kategori: 'bpkb', jenis: 'mobil' } }"
          class="pilihan-item"
        >
          <span class="pilihan-ikon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 13l2-5.4A2 2 0 0 1 6.9 6h10.2a2 2 0 0 1 1.9 1.6L21 13" />
              <path d="M3 13h18v3.5a1 1 0 0 1-1 1h-1.5" />
              <path d="M5.5 17.5H4a1 1 0 0 1-1-1V13" />
              <circle cx="7" cy="17.5" r="1.6" />
              <circle cx="17" cy="17.5" r="1.6" />
            </svg>
          </span>
          <span class="pilihan-isi">
            <strong>BPKB mobil</strong>
            <span>Tenor hingga 47 bulan dengan pencairan dana hingga Rp200 juta.</span>
            <span class="panah">Ajukan Sekarang →</span>
          </span>
        </RouterLink>
        </div>
      </section>
    </div>

    <section id="simulasi" class="bagian">
      <h2>Simulasi angsuran</h2>
      <SimulasiAngsuran />
    </section>

    <section class="bagian">
      <h2>Cara mengajukan</h2>
      <ol class="langkah">
        <li v-for="(l, i) in langkah" :key="l.judul">
          <span class="nomor" aria-hidden="true">{{ i + 1 }}</span>
          <div>
            <h3>{{ l.judul }}</h3>
            <p>{{ l.isi }}</p>
          </div>
        </li>
      </ol>
    </section>

    <section class="bagian">
      <h2>Syarat dan dokumen</h2>
      <div class="syarat">
        <div class="syarat-kartu">
          <h3>Dokumen</h3>
          <ul>
            <li v-for="d in dokumen" :key="d">{{ d }}</li>
          </ul>
        </div>
        <div class="syarat-kartu">
          <h3>Ketentuan kendaraan</h3>
          <ul>
            <li v-for="k in ketentuan" :key="k">{{ k }}</li>
          </ul>
        </div>
      </div>
      <p class="catatan">
        Rincian dokumen bisa berbeda tergantung penilaian. Tim akan mengonfirmasi lewat WhatsApp
        sebelum proses berlanjut.
      </p>
    </section>

    <section class="bagian">
      <h2>Pertanyaan yang sering diajukan</h2>
      <div class="tanya">
        <details v-for="q in tanya" :key="q.t">
          <summary>{{ q.t }}</summary>
          <p>{{ q.j }}</p>
        </details>
      </div>
    </section>

    <section v-if="bacaan.length" class="bagian">
      <h2>Baca juga</h2>
      <ul class="bacaan">
        <li v-for="b in bacaan" :key="b.slug">
          <RouterLink :to="{ name: 'artikel-detail', params: { slug: b.slug } }">
            {{ b.judul }}
          </RouterLink>
        </li>
      </ul>
      <RouterLink :to="{ name: 'artikel' }" class="semua-artikel">Semua artikel →</RouterLink>
    </section>

    <section class="ajakan">
      <h2>Masih ragu memilih?</h2>
      <p>
        Tanyakan langsung lewat WhatsApp {{ WA_TAMPILAN }} — tim kami membantu menghitung
        simulasi dan menjelaskan dokumen yang dibutuhkan.
      </p>
      <a class="tombol tombol-utama" :href="tautanSimulasi" target="_blank" rel="noopener">
        Simulasi lewat WhatsApp
      </a>
    </section>
  </div>
</template>

<style scoped>
.pembiayaan {
  max-width: 660px;
  margin: 0 auto;
}
.kembali {
  display: inline-block;
  margin-bottom: 12px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--teks-lembut);
  text-decoration: none;
}
.kembali:hover {
  color: var(--utama-gelap);
}

/* Hero */
.hero {
  position: relative;
  overflow: hidden;
  padding: 24px 20px;
  border-radius: 20px;
  color: #ffffff;
  background: linear-gradient(135deg, #000000 0%, #141414 55%, #2a2a2a 100%);
  box-shadow: 0 18px 34px -20px rgba(0, 0, 0, 0.55);
}
.hero::after {
  content: '';
  position: absolute;
  inset: auto -40px -70px auto;
  width: 190px;
  height: 190px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  pointer-events: none;
}
.lencana {
  display: inline-block;
  padding: 4px 10px;
  margin-bottom: 12px;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.16);
}
.hero h1 {
  margin: 0 0 10px;
  font-size: 1.35rem;
  line-height: 1.28;
  letter-spacing: -0.01em;
}
.hero p {
  margin: 0;
  max-width: 46ch;
  font-size: 0.88rem;
  line-height: 1.6;
  color: rgba(226, 232, 240, 0.92);
}
.hero .hero-ajakan {
  margin-top: 12px;
  font-size: 0.86rem;
  font-weight: 600;
  color: #ffd633;
}
.hero-aksi {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 18px;
}
.hero-aksi .tombol {
  flex: 1 1 160px;
  justify-content: center;
  text-align: center;
  font-size: 0.84rem;
}

.tombol {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 11px 18px;
  font-size: 0.85rem;
  font-weight: 700;
  font-family: inherit;
  text-decoration: none;
  border-radius: 11px;
  border: 1px solid transparent;
  transition:
    transform 0.12s ease,
    background 0.15s ease;
}
.tombol:hover {
  transform: translateY(-1px);
}
.tombol:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}
.tombol-utama {
  color: #141414;
  background: var(--aksen);
  box-shadow: 0 10px 20px -12px rgba(255, 255, 255, 0.7);
}
.tombol-kaca {
  color: #f7f7f7;
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.28);
}

/* Gambar */
.gambar-pembiayaan {
  margin: 16px 0 0;
}
.gambar-pembiayaan img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  background: var(--permukaan-lembut);
  border-radius: 16px;
}
.gambar-pembiayaan figcaption {
  margin-top: 6px;
  font-size: 0.72rem;
  color: var(--teks-samar);
}
.gambar-pembiayaan a {
  color: var(--teks-lembut);
  text-decoration: underline;
  text-underline-offset: 2px;
}
.gambar-pembiayaan a:hover {
  color: var(--utama-gelap);
}

/* Bagian umum */
.bagian {
  margin-top: 28px;
}
.bagian h2 {
  margin: 0 0 6px;
  font-size: 1.08rem;
  letter-spacing: -0.01em;
}
.pengantar {
  margin: 0 0 14px;
  font-size: 0.85rem;
  color: var(--teks-lembut);
}

/* Pilihan jaminan */
.pilihan {
  display: grid;
  gap: 10px;
  margin-top: 12px;
}
.pilihan-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  color: var(--teks);
  text-decoration: none;
  background: var(--permukaan);
  border: 1px solid var(--garis);
  border-radius: 14px;
  box-shadow: var(--bayang-kartu);
  transition:
    border-color 0.15s ease,
    transform 0.12s ease,
    background 0.15s ease;
}
.pilihan-item:hover {
  background: var(--utama-tipis);
  border-color: var(--utama-cerah);
  transform: translateY(-1px);
}
.pilihan-item:focus-visible {
  outline: 2px solid var(--utama);
  outline-offset: 2px;
}
.pilihan-ikon {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 42px;
  height: 42px;
  color: var(--utama-gelap);
  border-radius: 12px;
  background: var(--utama-tipis);
}
.pilihan-ikon svg {
  width: 23px;
  height: 23px;
}
.pilihan-isi {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.pilihan-isi strong {
  font-size: 0.94rem;
}
.pilihan-isi span {
  font-size: 0.79rem;
  line-height: 1.45;
  color: var(--teks-lembut);
}
.pilihan-isi .panah {
  margin-top: 6px;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--utama);
}

/* Langkah */
.langkah {
  display: grid;
  gap: 12px;
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
}
.langkah li {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}
.nomor {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 28px;
  height: 28px;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--utama-gelap);
  border-radius: 999px;
  background: var(--utama-tipis);
}
.langkah h3 {
  margin: 3px 0 3px;
  font-size: 0.9rem;
}
.langkah p {
  margin: 0;
  font-size: 0.82rem;
  line-height: 1.55;
  color: var(--teks-lembut);
}

/* Syarat */
.syarat {
  display: grid;
  gap: 12px;
}
.syarat-kartu {
  padding: 16px;
  background: var(--permukaan-lembut);
  border: 1px solid var(--garis);
  border-radius: 14px;
}
.syarat-kartu h3 {
  margin: 0 0 8px;
  font-size: 0.86rem;
}
.syarat-kartu ul {
  margin: 0;
  padding-left: 18px;
}
.syarat-kartu li {
  margin-bottom: 6px;
  font-size: 0.82rem;
  line-height: 1.5;
  color: var(--teks-lembut);
}
.syarat-kartu li:last-child {
  margin-bottom: 0;
}
.catatan {
  margin: 10px 0 0;
  font-size: 0.75rem;
  line-height: 1.5;
  color: var(--teks-samar);
}

/* FAQ */
.tanya {
  margin-top: 12px;
  display: grid;
  gap: 8px;
}
.tanya details {
  background: var(--permukaan);
  border: 1px solid var(--garis);
  border-radius: 12px;
  padding: 12px 14px;
}
.tanya summary {
  cursor: pointer;
  font-size: 0.86rem;
  font-weight: 600;
  line-height: 1.45;
}
.tanya summary::marker {
  color: var(--utama);
}
.tanya details[open] summary {
  margin-bottom: 6px;
}
.tanya p {
  margin: 0;
  font-size: 0.82rem;
  line-height: 1.6;
  color: var(--teks-lembut);
}

/* Baca juga */
.bacaan {
  margin: 12px 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 8px;
}
.bacaan a {
  display: block;
  padding: 11px 14px;
  font-size: 0.84rem;
  font-weight: 600;
  line-height: 1.45;
  color: var(--teks);
  text-decoration: none;
  background: var(--permukaan);
  border: 1px solid var(--garis);
  border-radius: 12px;
}
.bacaan a:hover {
  color: var(--utama-gelap);
  border-color: var(--utama-cerah);
}
.semua-artikel {
  display: inline-block;
  margin-top: 10px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--utama-gelap);
  text-decoration: none;
}
.semua-artikel:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

/* Ajakan */
.ajakan {
  margin-top: 28px;
  padding: 18px;
  text-align: center;
  border-radius: 16px;
  background: var(--utama-tipis);
  border: 1px solid var(--garis);
}
.ajakan h2 {
  margin: 0 0 6px;
  font-size: 1rem;
}
.ajakan p {
  margin: 0 0 14px;
  font-size: 0.83rem;
  line-height: 1.55;
  color: var(--teks-lembut);
}
.ajakan .tombol {
  background: var(--utama);
  color: #fff;
  box-shadow: none;
}
.ajakan .tombol:hover {
  background: var(--utama-gelap);
}
.ajakan .tombol:focus-visible {
  outline-color: var(--utama);
}

/* Desktop: halaman melebar, gambar dan pilihan jaminan berdampingan. */
@media (min-width: 900px) {
  .pembiayaan {
    max-width: 1040px;
  }
  .kembali {
    margin-bottom: 14px;
  }
  .hero {
    padding: 38px 40px;
    border-radius: 22px;
  }
  .hero h1 {
    max-width: 24ch;
    font-size: 1.95rem;
    line-height: 1.2;
  }
  .hero p {
    max-width: 56ch;
    font-size: 0.96rem;
  }
  .hero-aksi {
    margin-top: 22px;
  }
  .hero-aksi .tombol {
    flex: 0 0 auto;
    padding: 12px 26px;
    font-size: 0.9rem;
  }

  .ringkas {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    align-items: center;
    gap: 26px;
    margin-top: 20px;
  }
  .ringkas .gambar-pembiayaan {
    margin: 0;
  }
  .ringkas .gambar-pembiayaan img {
    aspect-ratio: 4 / 3;
  }
  .ringkas .pilih-jaminan {
    margin-top: 0;
  }
  .ringkas .pilih-jaminan h2 {
    font-size: 1.15rem;
  }

  .bagian {
    margin-top: 34px;
  }
  .bagian h2 {
    font-size: 1.18rem;
  }

  .pilihan {
    grid-template-columns: 1fr;
  }
  .pilihan-item {
    padding: 16px 18px;
  }

  .langkah {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 18px;
    margin-top: 16px;
  }
  .langkah li {
    flex-direction: column;
    gap: 8px;
  }
  .langkah h3 {
    margin-top: 0;
  }

  .syarat {
    grid-template-columns: 1fr 1fr;
    align-items: start;
    gap: 16px;
  }
  .syarat-kartu {
    padding: 18px;
    height: 100%;
    box-sizing: border-box;
  }

  /* FAQ mengalir dua kolom agar tidak memanjang ke bawah. */
  .tanya {
    display: block;
    columns: 2;
    column-gap: 14px;
    margin-top: 14px;
  }
  .tanya details {
    break-inside: avoid;
    margin: 0 0 10px;
    padding: 14px 16px;
  }

  .bacaan {
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }
  .semua-artikel {
    margin-top: 12px;
  }

  .ajakan {
    padding: 28px;
  }
  .ajakan h2 {
    font-size: 1.12rem;
  }
  .ajakan p {
    max-width: 62ch;
    margin-left: auto;
    margin-right: auto;
  }
}
</style>
