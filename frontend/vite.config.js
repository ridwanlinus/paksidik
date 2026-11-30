import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
    proxy: {
      // Teruskan request /api ke backend lokal. Pakai 127.0.0.1 (IPv4) agar
      // tidak salah resolve ke ::1 saat server hanya listen di IPv4.
      '/api': 'http://127.0.0.1:8080',
    },
  },
})
