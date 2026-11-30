import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Default: build web biasa (beberapa chunk, cocok untuk Netlify/Docker) ke dist/.
// `vite build --mode offline`: satu berkas index.html yang bisa dibuka dari file:// ke dist-offline/ (juga dipakai audit).
export default defineConfig(({ mode }) => {
  const offline = mode === 'offline'
  return {
    plugins: [react(), ...(offline ? [viteSingleFile()] : [])],
    build: {
      target: 'es2020',
      outDir: offline ? 'dist-offline' : 'dist',
      // Web: pisahkan pustaka (react, motion) supaya cache browser tidak ikut batal saat isi pelajaran berubah.
      ...(offline ? {} : { rolldownOptions: { output: { codeSplitting: { groups: [{ name: 'vendor', test: /node_modules/ }] } } } }),
    },
  }
})
