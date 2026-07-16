import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // Agar tailwind v4 use ho raha hai

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/taskflow-ai/', // <--- Yeh line add karein (Apni repo ka exact name '/' ke darmiyan)
})