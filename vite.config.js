import { defineConfig } from 'vite';
import { pagesPlugin } from './scripts/vite-pages-plugin.mjs';

// GitHub Pages 项目子路径部署：https://yuxinrun.github.io/mba-insight-hub/
// 如需部署到自定义域名根路径，设置环境变量 BASE_PATH=/ 后构建。
export default defineConfig({
  base: process.env.BASE_PATH || '/mba-insight-hub/',
  plugins: [pagesPlugin()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    target: 'es2019',
    rollupOptions: {
      input: 'src/scripts/main.js'
    }
  },
  server: { port: 5173 },
  preview: { port: 4173 }
});