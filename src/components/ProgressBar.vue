<template>
  <view class="st2">
    <view class="t">
      <text class="label">{{ label }}</text>
      <text class="value">{{ value }}</text>
    </view>
    <view class="bar"><view class="fill" :style="{ width: clamped + '%', background: color }"></view></view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{ label: string; value: number; color?: string }>(),
  { color: '#FF6B6B' },
)
const clamped = computed(() => Math.max(0, Math.min(100, props.value)))
</script>

<style scoped lang="scss">
@use "@/design/tokens.scss" as *;

.st2 {
  .t {
    display: flex;
    justify-content: space-between;
    font-size: $fs-sm;
    color: $ink2;
    font-weight: $fw-medium;
  }
  .value { color: $ink; font-weight: $fw-heavy; }
  .bar {
    height: 7px;
    background: #e9edf5;
    border-radius: 6px;
    margin-top: 4px;
    overflow: hidden;
  }
  .fill {
    display: block;
    height: 100%;
    border-radius: 6px;
    transition: width $dur-base;
  }
}
</style>
