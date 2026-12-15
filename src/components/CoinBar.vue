<template>
  <view class="coinbar" @click="$emit('go')">
    <text class="watermark">COIN</text>
    <view class="info">
      <text class="lab">我的猫币</text>
      <view class="num">{{ balance }}<text class="unit">🐾</text></view>
    </view>
    <view class="go">去喂养 →</view>
    <view class="bar"><view class="fill" :style="{ width: pct + '%' }"></view></view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { DAILY_CAP } from '@/utils/coin'

const props = withDefaults(defineProps<{ balance: number; todayEarned?: number }>(), { todayEarned: 0 })
defineEmits<{ go: [] }>()

const pct = computed(() => Math.min(100, Math.round((props.todayEarned / DAILY_CAP) * 100)))
</script>

<style scoped lang="scss">
@use "@/design/tokens.scss" as *;

.coinbar {
  margin-top: $sp-4 + 2px;
  background: $ink;
  border-radius: $r-xl;
  padding: $sp-4;
  color: #fff;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;

  .watermark {
    @include watermark(rgba(255, 255, 255, .05), 40px);
    top: -8px;
    right: 10px;
  }
  .info { position: relative; z-index: 2; }
  .lab { display: block; font-size: $fs-sm; color: #aab0c8; }
  .num { display: block; font-size: 38px; font-weight: $fw-black; line-height: 1.05; }
  .unit { font-size: $fs-md; color: $lemon; margin-left: 4px; }
  .go {
    margin-left: auto;
    background: $lemon;
    color: $ink;
    font-size: $fs-base;
    font-weight: $fw-black;
    padding: 9px 13px;
    border-radius: $r-md;
    position: relative;
    z-index: 2;
  }
  .bar {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: rgba(255, 255, 255, .1);
  }
  .fill { height: 100%; background: $mint; transition: width $dur-base; }
}
</style>
