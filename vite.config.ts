import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import { fileURLToPath } from 'url'

export default defineConfig({
  plugins: [vue()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    cssCodeSplit: true, // ⭐ 每个入口单独 css
    rollupOptions: {
      input: {
        common: path.resolve(__dirname, 'src/styles/common.scss'),
      },
      output: {
        assetFileNames: '[name].css',
        entryFileNames: 'ignore.js',
      },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
