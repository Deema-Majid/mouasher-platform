import path from 'path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // مسار الموقع على GitHub Pages: deema-majid.github.io/mouasher-platform/
  base: command === 'build' ? '/mouasher-platform/' : '/',
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
}));
