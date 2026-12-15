<template>
  <view :class="['pet', animate && 'breathe']" :style="{ width: size + 'px', height: size + 'px' }">
    <image
      v-if="!failed"
      class="img"
      :src="asset"
      :style="{ width: size + 'px', height: size + 'px' }"
      mode="aspectFit"
      @error="failed = true"
    />
    <text v-else class="fb">{{ fallbackEmoji }}</text>
  </view>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { getBreed } from '@/data/pets'

const props = withDefaults(
  defineProps<{ breed: string; size?: number; animate?: boolean }>(),
  { size: 180, animate: true },
)

const failed = ref(false)
const asset = computed(() => getBreed(props.breed).asset)
const fallbackEmoji = computed(() => (getBreed(props.breed).species === 'cat' ? '🐱' : '🐶'))

// 切换品种时重置加载失败状态。
watch(() => props.breed, () => { failed.value = false })
</script>

<style scoped>
.pet { display: flex; align-items: center; justify-content: center; }
.img { display: block; flex-shrink: 0; }
.fb { font-size: 96px; line-height: 1; }
.breathe { animation: breathe 2.6s ease-in-out infinite; }
@keyframes breathe {
  0%, 100% { transform: scale(1) translateY(0); }
  50% { transform: scale(1.035) translateY(-2px); }
}
</style>
