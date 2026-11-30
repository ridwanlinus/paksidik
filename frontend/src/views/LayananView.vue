<script setup>
import { computed } from 'vue'
import { layanan } from '../layanan'

// Halaman /pembiayaan dan /unit-baru memakai tampilan yang sama,
// hanya dibatasi pada satu kategori.
const props = defineProps({
  hanya: { type: String, default: '' },
})

const daftar = computed(() =>
  props.hanya ? layanan.filter((l) => l.key === props.hanya) : layanan,
)

const kepala = computed(() => {
  if (props.hanya === 'bpkb') {
    return {
      judul: 'Pembiayaan — dana tunai',
      keterangan: 'Pilih jenis kendaraan jaminan BPKB Anda untuk membuka halaman pengajuan.',
    }
  }
  if (props.hanya === 'unit_baru') {
    return {
      judul: 'Unit baru — motor & mobil',
      keterangan: 'Pilih jenis kendaraan baru yang Anda inginkan untuk membuka halaman pengajuan.',
    }
  }
  return {
    judul: 'Pilih layanan',
    keterangan: 'Tentukan layanan dan jenis kendaraan Anda untuk membuka halaman pengajuan.',
  }
})
</script>

<template>
  <section class="pilih">
    <RouterLink to="/" class="kembali">← Beranda</RouterLink>

    <header class="kepala">
      <h1>{{ kepala.judul }}</h1>
      <p>{{ kepala.keterangan }}</p>
    </header>

    <div class="daftar-layanan" :class="{ tunggal: !!hanya }">
      <article
        v-for="l in daftar"
        :key="l.key"
        class="layanan"
        :class="`layanan-${l.key}`"
      >
        <div class="layanan-kepala">
          <span class="ikon" aria-hidden="true">{{ l.ikon }}</span>
          <div>
            <h3>{{ l.judul }}</h3>
            <p>{{ l.keterangan }}</p>
          </div>
        </div>

        <div class="pilihan">
          <RouterLink
            v-for="j in l.jenis"
            :key="j.key"
            :to="{ name: 'ajukan', params: { kategori: l.key, jenis: j.key } }"
            class="pilihan-item"
          >
            <span>{{ j.label }}</span>
            <span class="panah" aria-hidden="true">→</span>
          </RouterLink>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.pilih {
  max-width: 620px;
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
  margin-bottom: 16px;
}
.kepala h1 {
  font-size: 1.24rem;
  margin-bottom: 6px;
}
.kepala p {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--teks-lembut);
}
.daftar-layanan {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.layanan {
  --warna: var(--utama);
  --tipis: var(--utama-tipis);
  background: var(--permukaan);
  border: 1px solid var(--garis);
  border-top: 3px solid var(--warna);
  border-radius: 16px;
  padding: 16px;
  box-shadow: var(--bayang-kartu);
}
.layanan-unit_baru {
  --warna: var(--aksen);
  --tipis: var(--aksen-tipis);
}
.layanan-kepala {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 14px;
}
.ikon {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 40px;
  height: 40px;
  font-size: 1.15rem;
  border-radius: 12px;
  background: var(--tipis);
  border: 1px solid rgba(255, 255, 255, 0.7);
}
.layanan-kepala h3 {
  margin: 2px 0 4px;
  font-size: 0.98rem;
  letter-spacing: -0.01em;
  color: var(--teks);
}
.layanan-kepala p {
  margin: 0;
  font-size: 0.79rem;
  line-height: 1.45;
  color: var(--teks-lembut);
}
.pilihan {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.pilihan-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 14px;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--teks);
  text-decoration: none;
  background: var(--permukaan-lembut);
  border: 1px solid var(--garis);
  border-radius: 12px;
  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    transform 0.12s ease;
}
.pilihan-item .panah {
  color: var(--warna);
  font-weight: 700;
}
.pilihan-item:hover {
  background: var(--tipis);
  border-color: var(--warna);
  transform: translateY(-1px);
}
.pilihan-item:focus-visible {
  outline: 2px solid var(--warna);
  outline-offset: 2px;
}

/* Desktop: kartu layanan berdampingan. */
@media (min-width: 820px) {
  .pilih {
    max-width: 960px;
  }
  .kepala h1 {
    font-size: 1.5rem;
  }
  .kepala p {
    font-size: 0.9rem;
  }
  .daftar-layanan {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: start;
    gap: 18px;
  }
  .daftar-layanan.tunggal {
    grid-template-columns: minmax(0, 560px);
  }
  .layanan {
    padding: 22px;
  }
  .layanan-kepala h3 {
    font-size: 1.05rem;
  }
  .pilihan-item {
    padding: 13px 15px;
  }
}
</style>
