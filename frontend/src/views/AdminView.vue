<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import KanbanBoard from '../components/KanbanBoard.vue'
import { cekSesi, logout } from '../auth'

const router = useRouter()
const nama = ref('')

async function keluar() {
  await logout()
  router.replace({ name: 'login' })
}

onMounted(async () => {
  const sesi = await cekSesi()
  if (sesi) nama.value = sesi.username
})
</script>

<template>
  <section>
    <div class="baris-admin">
      <span class="siapa">Masuk sebagai <strong>{{ nama || '...' }}</strong></span>
      <div class="aksi-admin">
        <RouterLink to="/" class="beranda">Beranda</RouterLink>
        <button class="keluar" type="button" @click="keluar">Keluar</button>
      </div>
    </div>

    <KanbanBoard />
  </section>
</template>

<style scoped>
.baris-admin {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
  padding: 8px 10px 8px 14px;
  font-size: 0.8rem;
  color: var(--teks-lembut);
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid var(--garis);
  border-radius: 999px;
  backdrop-filter: blur(6px);
}
.siapa strong {
  color: var(--teks);
}
.aksi-admin {
  display: flex;
  align-items: center;
  gap: 6px;
}
.beranda {
  padding: 7px 12px;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--utama-gelap);
  text-decoration: none;
  border-radius: 999px;
}
.beranda:hover {
  background: var(--utama-tipis);
}
.keluar {
  padding: 7px 14px;
  font-size: 0.78rem;
  font-weight: 600;
  border: 1px solid var(--merah-tipis);
  background: transparent;
  border-radius: 999px;
  color: var(--merah);
}
.keluar:hover {
  background: var(--merah-tipis);
}
</style>
