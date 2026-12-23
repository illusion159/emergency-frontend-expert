import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    // 三端端口分离：用户端 5173 / 专家端 5174 / 员工端 5175（预留）
    port: 5174,
    strictPort: true,
    proxy: {
      // 专家端接口 → 共用业务中台(Node 后端)
      '/api/v1': { target: 'http://localhost:3001', changeOrigin: true },
    },
  },
})
