import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  preview: {
    host: true,                           // allow 0.0.0.0
    port: 4173,                           // fallback, Render will override with $PORT
    allowedHosts: [
      'smart-food-planner-1.onrender.com' // <--- add your Render domain
    ]
  }
})
