import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // <-- Ini jangan sampai hancur atau lupa di-import!

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // <-- Dipanggil di sini
  ],
})