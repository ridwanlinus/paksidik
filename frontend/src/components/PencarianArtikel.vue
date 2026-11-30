<script setup>
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { daftarArtikel } from '../artikel/daftar'
import { saringArtikel } from '../artikel/cari'

const props = defineProps({
  // Kueri yang sedang aktif di halaman daftar.
  kueri: { type: String, default: '' },
})

const router = useRouter()
const kata = ref(props.kueri)
const fokus = ref(false)

watch(
  () => props.kueri,
  (nilai) => {
    kata.value = nilai
  },
)

const hasil = computed(() => {
  const kueri = kata.value.trim()
  if (kueri.length < 2) return []
  return saringArtikel(daftarArtikel, kueri).slice(0, 6)
})

const tampilHasil = computed(() => fokus.value && kata.value.trim().length >= 2)

function kirim() {
  const kueri = kata.value.trim()
  fokus.value = false
  router.push({ name: 'artikel', query: kueri ? { cari: kueri } : {} })
}
</script>

<template>
  <form class="cari" role="search" @submit.prevent="kirim">
    <label class="sr-saja" for="cari-artikel">Cari artikel</label>
    <div class="kolom">
      <input
        id="cari-artikel"
        v-model="kata"
        type="search"
        placeholder="Cari artikel, mis. AC mobil"
        autocomplete="off"
        @focus="fokus = true"
        @blur="fokus = false"
      />
      <button type="submit" class="tombol-cari">Cari</button>
    </div>

    <ul v-if="tampilHasil" class="hasil">
      <li v-for="a in hasil" :key="a.slug">
        <RouterLink :to="{ name: 'artikel-detail', params: { slug: a.slug } }">
          <span class="judul">{{ a.judul }}</span>
          <span class="topik">{{ a.topik }}</span>
        </RouterLink>
      </li>
      <li v-if="!hasil.length" class="kosong">
        Tidak ada artikel yang cocok. Coba kata lain.
      </li>
      <li v-else class="semua">
        <RouterLink :to="{ name: 'artikel', query: { cari: kata.trim() } }">
          Lihat semua hasil untuk “{{ kata.trim() }}”
        </RouterLink>
      </li>
    </ul>
  </form>
</template>

<style scoped>
.cari {
  position: relative;
}
.kolom {
  display: flex;
  gap: 8px;
}
input {
  flex: 1 1 auto;
  min-width: 0;
  padding: 9px 12px;
  font-family: inherit;
  font-size: 0.86rem;
  color: var(--teks);
  background: var(--permukaan);
  border: 1px solid var(--garis);
  border-radius: 10px;
}
input::placeholder {
  color: var(--teks-samar);
}
input:focus-visible {
  outline: none;
  border-color: var(--utama-cerah);
  box-shadow: var(--cincin);
}
.tombol-cari {
  flex: 0 0 auto;
  padding: 9px 14px;
  font-family: inherit;
  font-size: 0.84rem;
  font-weight: 700;
  color: #fff;
  background: var(--gradien-utama);
  border: 0;
  border-radius: 10px;
}
.tombol-cari:hover {
  filter: brightness(1.05);
}
.hasil {
  position: absolute;
  z-index: 20;
  left: 0;
  right: 0;
  max-height: 320px;
  margin: 6px 0 0;
  padding: 6px;
  overflow-y: auto;
  list-style: none;
  background: var(--permukaan);
  border: 1px solid var(--garis);
  border-radius: 12px;
  box-shadow: 0 18px 30px -18px rgba(0, 0, 0, 0.45);
}
.hasil a {
  display: block;
  padding: 8px 10px;
  color: inherit;
  text-decoration: none;
  border-radius: 8px;
}
.hasil a:hover {
  background: var(--utama-tipis);
}
.hasil .judul {
  display: block;
  font-size: 0.84rem;
  font-weight: 600;
  line-height: 1.4;
  color: var(--teks);
}
.hasil .topik {
  font-size: 0.72rem;
  color: var(--teks-samar);
}
.hasil .kosong,
.hasil .semua {
  padding: 8px 10px;
  font-size: 0.8rem;
  color: var(--teks-lembut);
}
.hasil .semua a {
  padding: 0;
  color: var(--utama);
  font-weight: 600;
}
</style>
