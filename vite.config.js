import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'
import path from 'path'

export default defineConfig({
  plugins: [
    uni({
      vueOptions: {
        compilerOptions: {
          isCustomElement: (tag) => {
            // uni-app 原生组件列表
            const uniComponents = [
              'view', 'text', 'button', 'image', 'input', 'textarea',
              'scroll-view', 'swiper', 'swiper-item', 'picker', 'picker-view',
              'checkbox', 'checkbox-group', 'radio', 'radio-group',
              'switch', 'slider', 'progress', 'label', 'form',
              'navigator', 'web-view', 'cover-view', 'cover-image',
              'map', 'canvas', 'video', 'audio', 'live-player', 'live-pusher',
              'editor', 'rich-text', 'ad', 'official-account',
              'open-data', 'webview', 'movable-area', 'movable-view'
            ]
            return uniComponents.includes(tag)
          }
        }
      }
    })
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@import "@/uni.scss";`
      }
    }
  },
  server: {
    port: 5173,
    open: true,
    host: 'localhost',
    strictPort: false,
    cors: true,
    hmr: {
      overlay: true
    }
  },
  // 确保在控制台显示服务器信息
  logLevel: 'info',
  clearScreen: false,
  publicDir: 'static',
  assetsInclude: ['**/*.woff', '**/*.woff2', '**/*.ttf', '**/*.eot', '**/*.geojson']
})