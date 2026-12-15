import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'

// uni-app Vue3 + Vite：插件内部已集成 @vitejs/plugin-vue，无需重复注册。
export default defineConfig({
  plugins: [uni()],
})
