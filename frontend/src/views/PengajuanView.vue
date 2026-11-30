<script setup>
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PengajuanForm from '../components/PengajuanForm.vue'
import { cariLayanan } from '../layanan'

const route = useRoute()
const router = useRouter()

// Layanan ditentukan oleh URL: /ajukan/{kategori}/{jenis}
const pilihan = computed(() => cariLayanan(route.params.kategori, route.params.jenis))

// Unit dan warna pilihan dari katalog unit baru, bila ada.
const unit = computed(() => (typeof route.query.unit === 'string' ? route.query.unit : ''))
const warna = computed(() => (typeof route.query.warna === 'string' ? route.query.warna : ''))

watch(
  pilihan,
  (nilai) => {
    // URL tidak dikenal (mis. salah ketik): kembali ke beranda.
    if (!nilai) router.replace('/')
  },
  { immediate: true },
)
</script>

<template>
  <div class="halaman">
    <RouterLink to="/" class="kembali">← Beranda</RouterLink>

    <template v-if="pilihan">
      <header class="judul">
        <span class="ikon" aria-hidden="true">{{ pilihan.kategori.ikon }}</span>
        <div>
          <h1>{{ pilihan.kategori.judul }}</h1>
          <p>
            Pengajuan {{ pilihan.jenis.label }}<template v-if="unit"> · {{ unit }}</template>
          </p>
        </div>
      </header>

      <PengajuanForm
        :key="route.fullPath"
        :kategori="pilihan.kategori.key"
        :jenis-kendaraan="pilihan.jenis.key"
        :unit="unit"
        :warna="warna"
      />
    </template>
  </div>
</template>

<style scoped>
.halaman {
  max-width: 480px;
  margin: 0 auto;
}

/* Desktop: kolom form sedikit lebih lebar. */
@media (min-width: 820px) {
  .halaman {
    max-width: 620px;
  }
  .judul h1 {
    font-size: 1.15rem;
  }
}
.kembali {
  display: inline-block;
  margin-bottom: 10px;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--teks-lembut);
  text-decoration: none;
}
.kembali:hover {
  color: var(--utama-gelap);
}
.judul {
  display: flex;
  align-items: center;
  gap: 11px;
  margin-bottom: 12px;
}
.ikon {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  font-size: 1.05rem;
  border-radius: 11px;
  background: var(--utama-tipis);
}
.judul h1 {
  margin: 0 0 2px;
  font-size: 1rem;
}
.judul p {
  margin: 0;
  font-size: 0.78rem;
  color: var(--teks-lembut);
}
</style>
