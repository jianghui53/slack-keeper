<script setup lang="ts">
import { onLaunch, onShow } from '@dcloudio/uni-app'
import { storage } from '@/services/storage'

// 首次打开引导选猫/狗：无本地档案则跳转 guide 页。
// 直接走 storage 统一入口（自动 JSON.parse），不走 Pinia 是为了避免
// App 生命周期里 store 尚未激活；同时保证与 store 读取口径一致。
function ensureProfile() {
  const profile = storage.readUser()
  if (!profile || !profile.id) {
    // 已在引导页就别重复跳转，避免 onShow 触发 reLaunch 循环
    const pages = getCurrentPages()
    const current = pages.length ? (pages[pages.length - 1] as any).route : ''
    if (current === 'pages/guide/index') return
    uni.reLaunch({ url: '/pages/guide/index' })
  }
}

onLaunch(() => ensureProfile())
onShow(() => ensureProfile())
</script>

<style lang="scss">
@use "@/styles/global.scss";
</style>
