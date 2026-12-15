<template>
  <view class="status" :style="{ height: barHeight + 'px' }">
    <text class="time">{{ time }}</text>
    <view class="caret"><text>▮▮▮</text><text class="mid">︿</text><text>✦</text></view>
  </view>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

function formatNow() {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

let statusBarHeight = 20
try {
  statusBarHeight = uni.getSystemInfoSync().statusBarHeight || 20
} catch (_) { /* H5 默认 20 */ }

const barHeight = Math.max(44, statusBarHeight + 8)
const time = ref(formatNow())
let timer: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  timer = setInterval(() => { time.value = formatNow() }, 30000)
})
onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped lang="scss">
@use "@/design/tokens.scss" as *;

.status {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 26px;
  font-size: $fs-md;
  font-weight: $fw-bold;
  position: relative;
  z-index: 5;

  .caret {
    display: flex;
    gap: 5px;
    align-items: center;
    font-size: $fs-base;
  }
  .mid { letter-spacing: -2px; }
}
</style>
