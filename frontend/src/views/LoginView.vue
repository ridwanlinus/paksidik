<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { cekSesi, login } from '../auth'

const route = useRoute()
const router = useRouter()

const username = ref('')
const password = ref('')
const memproses = ref(false)
const galat = ref('')

function tujuan() {
  const lanjut = route.query.lanjut
  return typeof lanjut === 'string' && lanjut.startsWith('/administrator') ? lanjut : '/administrator'
}

async function kirim() {
  memproses.value = true
  galat.value = ''
  try {
    await login(username.value, password.value)
    router.replace(tujuan())
  } catch (e) {
    galat.value = e.message
  } finally {
    memproses.value = false
  }
}

onMounted(async () => {
  // Sudah punya sesi aktif: tidak perlu login lagi.
  if (await cekSesi()) router.replace(tujuan())
})
</script>

<template>
  <div class="bungkus">
    <form class="kartu" @submit.prevent="kirim">
      <span class="kunci" aria-hidden="true">🔒</span>
      <h2>Masuk administrator</h2>

      <label>
        Username
        <input v-model.trim="username" type="text" autocomplete="username" required />
      </label>

      <label>
        Password
        <input v-model="password" type="password" autocomplete="current-password" required />
      </label>

      <button type="submit" :disabled="memproses">
        {{ memproses ? 'Memeriksa...' : 'Masuk' }}
      </button>

      <p v-if="galat" class="galat">{{ galat }}</p>
    </form>
  </div>
</template>

<style scoped>
.bungkus {
  display: flex;
  justify-content: center;
  padding: 18px 0;
}
form.kartu {
  width: 100%;
  max-width: 380px;
  padding: 24px 22px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.05),
    0 24px 48px -28px rgba(49, 46, 129, 0.55);
  background:
    linear-gradient(180deg, rgba(238, 240, 255, 0.7) 0%, #fff 26%) border-box;
}
form.kartu h2 {
  font-size: 1.12rem;
  margin-bottom: 4px;
}
.kunci {
  display: inline-grid;
  place-items: center;
  width: 34px;
  height: 34px;
  margin-bottom: 12px;
  border-radius: 11px;
  font-size: 0.95rem;
  color: #fff;
  background: var(--gradien-utama);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.4);
}
label {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  margin-bottom: 12px;
  color: var(--teks-lembut);
}
input {
  display: block;
  width: 100%;
  box-sizing: border-box;
  margin-top: 5px;
  padding: 11px 12px;
  font-size: 0.95rem;
  color: var(--teks);
  border: 1px solid var(--garis);
  border-radius: 10px;
  background: var(--permukaan-lembut);
}
input:focus-visible {
  background: #fff;
}
button {
  width: 100%;
  padding: 12px;
  margin-top: 4px;
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: 0.01em;
  border: 0;
  border-radius: 10px;
  background: var(--gradien-utama);
  color: #fff;
  box-shadow: 0 10px 20px -12px rgba(0, 0, 0, 0.45);
}
button:hover:not(:disabled) {
  filter: brightness(1.06);
}
button:active:not(:disabled) {
  transform: translateY(1px);
}
button:disabled {
  background: var(--garis-tegas);
  box-shadow: none;
  cursor: not-allowed;
}
.galat {
  margin: 12px 0 0;
  padding: 9px 12px;
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--merah);
  background: var(--merah-tipis);
  border-radius: 10px;
}
</style>
