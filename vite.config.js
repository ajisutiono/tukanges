import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use relative base so assets work when deployed to subpaths or some edge hosts
export default defineConfig({
  base: './',
  plugins: [react()]
})
