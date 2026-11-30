<script setup>
import { tautanWhatsApp, WA_TAMPILAN } from '../layanan'

// Layanan yang ditawarkan, masing-masing menuju halaman yang relevan.
const layananKami = [
  {
    judul: 'Pinjaman Dana Jaminan BPKB',
    isi: 'Solusi kebutuhan dana tunai dengan jaminan BPKB motor maupun mobil.',
    to: { name: 'pembiayaan' },
    tautan: 'Detail dana tunai',
  },
  {
    judul: 'Pengajuan Motor Baru',
    isi: 'Membantu Anda mendapatkan kendaraan baru dengan pilihan skema pembiayaan yang sesuai.',
    to: { name: 'unit-baru', query: { jenis: 'motor' } },
    tautan: 'Lihat katalog motor',
  },
  {
    judul: 'Pengajuan Mobil',
    isi: 'Memberikan kemudahan dalam proses pengajuan pembiayaan kendaraan roda empat.',
    to: { name: 'unit-baru', query: { jenis: 'mobil' } },
    tautan: 'Lihat katalog mobil',
  },
  {
    judul: 'Layanan Konsultasi & Pendampingan',
    isi: 'Membantu memahami persyaratan, proses, dan pilihan pembiayaan yang tersedia.',
    to: { name: 'layanan' },
    tautan: 'Konsultasi sekarang',
  },
]

const tautanTanya = tautanWhatsApp(
  'Halo, saya ingin berkonsultasi tentang solusi pembiayaan yang tersedia.',
)
</script>

<template>
  <section class="tentang">
    <RouterLink to="/" class="kembali">← Beranda</RouterLink>

    <header class="kepala">
      <p class="eyebrow">Tentang Kami</p>
      <h1>Solusi Pembiayaan untuk Berbagai Kebutuhan Anda</h1>
      <p class="kepala-lead">
        Kami hadir untuk membantu masyarakat mendapatkan solusi pembiayaan yang mudah,
        praktis, dan sesuai dengan kebutuhan.
      </p>
    </header>

    <section class="bagian bagian-cerita" aria-labelledby="judul-cerita">
      <h2 id="judul-cerita">Siapa Kami</h2>
      <p>
        Melalui layanan pinjaman dana dengan jaminan BPKB kendaraan serta pengajuan
        kendaraan baru, kami membantu Anda mendapatkan akses pembiayaan untuk berbagai
        keperluan, baik kebutuhan pribadi, keluarga, maupun pengembangan usaha.
      </p>
      <p>
        Sebagai <strong>agen resmi pembiayaan</strong>, kami menghubungkan calon nasabah
        dengan layanan pembiayaan dari mitra perusahaan terpercaya, dengan proses
        pengajuan yang mudah, informasi yang transparan, dan pendampingan dari awal
        hingga proses selesai.
      </p>
    </section>

    <section class="bagian bagian-layanan" aria-labelledby="judul-layanan">
      <h2 id="judul-layanan">Layanan Kami</h2>
      <div class="layanan-daftar">
        <article v-for="l in layananKami" :key="l.judul" class="layanan-kartu">
          <h3>{{ l.judul }}</h3>
          <p>{{ l.isi }}</p>
          <RouterLink :to="l.to" class="layanan-tautan">{{ l.tautan }} →</RouterLink>
        </article>
      </div>
    </section>

    <section class="bagian bagian-jangkauan" aria-labelledby="judul-jangkauan">
      <h2 id="judul-jangkauan">Jangkauan Layanan Seluruh Indonesia</h2>
      <p>
        Dengan jaringan agen dan mitra yang terus berkembang, kami berkomitmen memberikan
        layanan kepada masyarakat di berbagai wilayah Indonesia. Kami berupaya menjangkau
        calon nasabah dari berbagai kota hingga daerah, sehingga akses informasi dan
        pengajuan pembiayaan dapat dilakukan dengan lebih mudah.
      </p>
    </section>

    <section class="bagian bagian-komitmen" aria-labelledby="judul-komitmen">
      <h2 id="judul-komitmen">Komitmen Kami</h2>
      <p>
        Kami percaya bahwa setiap kebutuhan memiliki solusi. Karena itu, kami mengutamakan
        pelayanan yang responsif, proses yang jelas, komunikasi yang jujur, serta
        pendampingan yang mengutamakan kenyamanan calon nasabah.
      </p>
      <blockquote class="kutipan">
        Mudah mengajukan, jelas prosesnya, dan ada pendampingan setiap langkahnya.
      </blockquote>
      <p>
        Kami siap menjadi partner Anda dalam menemukan solusi pembiayaan yang tepat.
      </p>
    </section>

    <section class="ajakan" aria-labelledby="judul-ajakan">
      <h2 id="judul-ajakan">Mulai diskusikan kebutuhan Anda</h2>
      <p>Tim kami siap membantu memahami pilihan pembiayaan yang paling sesuai.</p>
      <div class="ajakan-aksi">
        <a class="tombol-utama" :href="tautanTanya" target="_blank" rel="noopener">
          Hubungi WhatsApp {{ WA_TAMPILAN }}
        </a>
        <RouterLink to="/layanan" class="tombol-garis">Pilih layanan</RouterLink>
      </div>
    </section>
  </section>
</template>

<style scoped>
.tentang {
  max-width: 760px;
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
.kepala {
  padding-bottom: 20px;
  border-bottom: 1px solid var(--garis);
}
.eyebrow {
  margin: 0 0 8px;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--aksen-gelap);
}
.kepala h1 {
  margin: 0 0 10px;
  max-width: 24ch;
  font-size: 1.4rem;
  line-height: 1.25;
  letter-spacing: -0.02em;
  color: var(--teks);
}
.kepala-lead {
  margin: 0;
  max-width: 60ch;
  font-size: 0.88rem;
  line-height: 1.65;
  color: var(--teks-lembut);
}

.bagian {
  padding-top: 24px;
}
.bagian h2 {
  margin: 0 0 10px;
  font-size: 1.05rem;
  letter-spacing: -0.01em;
  color: var(--teks);
}
.bagian p {
  margin: 0 0 10px;
  font-size: 0.85rem;
  line-height: 1.7;
  color: var(--teks-lembut);
}
.bagian p:last-child {
  margin-bottom: 0;
}

.layanan-daftar {
  display: grid;
  gap: 10px;
  margin-top: 12px;
}
.layanan-kartu {
  display: flex;
  flex-direction: column;
  padding: 16px;
  background: #fff;
  border: 1px solid var(--garis);
  border-left: 3px solid var(--aksen);
  border-radius: 12px;
}
.layanan-kartu h3 {
  margin: 0 0 5px;
  font-size: 0.9rem;
  color: var(--teks);
}
.layanan-kartu p {
  margin: 0 0 10px;
  font-size: 0.81rem;
  line-height: 1.6;
  color: var(--teks-lembut);
}
.layanan-tautan {
  margin-top: auto;
  width: max-content;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--utama-cerah);
  text-decoration: none;
}
.layanan-tautan:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.kutipan {
  margin: 16px 0;
  padding: 16px 18px;
  font-size: 0.92rem;
  font-weight: 600;
  line-height: 1.55;
  color: var(--teks);
  background: var(--aksen-tipis);
  border-left: 3px solid var(--aksen);
  border-radius: 0 10px 10px 0;
}

.ajakan {
  margin-top: 28px;
  padding: 20px;
  color: #fff;
  background: #141414;
  border-top: 3px solid var(--aksen);
  border-radius: 12px;
}
.ajakan h2 {
  margin: 0 0 6px;
  font-size: 1.05rem;
  color: var(--aksen);
}
.ajakan p {
  margin: 0 0 14px;
  font-size: 0.82rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.72);
}
.ajakan-aksi {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.tombol-utama,
.tombol-garis {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 11px 16px;
  font-size: 0.8rem;
  font-weight: 700;
  text-decoration: none;
  border: 1px solid transparent;
  border-radius: 7px;
}
.tombol-utama {
  color: #141414;
  background: var(--aksen);
}
.tombol-utama:hover {
  background: var(--aksen-cerah);
}
.tombol-garis {
  color: #fff;
  border-color: rgba(255, 255, 255, 0.32);
}
.tombol-garis:hover {
  background: rgba(255, 255, 255, 0.09);
}
.tombol-utama:focus-visible,
.tombol-garis:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}

@media (min-width: 820px) {
  .kepala h1 {
    font-size: 1.8rem;
  }
  .kepala-lead {
    font-size: 0.94rem;
  }
  .bagian {
    padding-top: 30px;
  }
  .bagian h2 {
    font-size: 1.18rem;
  }
  .bagian p {
    font-size: 0.9rem;
  }
  .layanan-daftar {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }
  .layanan-kartu {
    padding: 18px;
  }
  .ajakan {
    padding: 24px;
  }
  .ajakan h2 {
    font-size: 1.15rem;
  }
}

/* Desktop: halaman mengisi lebar kontainer, teks dibagi dua kolom. */
@media (min-width: 900px) {
  .tentang {
    max-width: 1000px;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-areas:
      'kembali kembali'
      'kepala kepala'
      'cerita jangkauan'
      'layanan layanan'
      'komitmen ajakan';
    column-gap: 32px;
    row-gap: 30px;
    align-items: start;
  }
  .kembali {
    grid-area: kembali;
    justify-self: start;
    margin-bottom: 0;
  }
  .kepala {
    grid-area: kepala;
  }
  .bagian-cerita {
    grid-area: cerita;
  }
  .bagian-jangkauan {
    grid-area: jangkauan;
  }
  .bagian-layanan {
    grid-area: layanan;
  }
  .bagian-komitmen {
    grid-area: komitmen;
  }
  .bagian {
    padding-top: 0;
  }
  .layanan-daftar {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px;
  }
  .layanan-kartu {
    padding: 16px;
  }
  .ajakan {
    grid-area: ajakan;
    margin-top: 0;
  }
}
</style>
