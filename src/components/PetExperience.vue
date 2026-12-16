<template>
  <view class="growth">
    <view class="row">
      <text>累计经验 {{ pet.exp }}{{ next ? ' / ' + next : '' }}</text>
      <text class="goal">{{ next ? '距 Lv.' + (pet.level + 1) + ' 还差 ' + (next - pet.exp) : '已满级' }}</text>
    </view>
    <view class="track"><view class="fill" :style="{ width: percent + '%' }" /></view>
    <view v-if="!compact" class="tip">完成观察打卡，按项目标注时长每分钟给当前伙伴加 1 点经验。玩小游戏和喂食不加经验。</view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { levelMinutes } from '@/data/pets'
import type { Pet } from '@/types'

const props = defineProps<{ pet: Pet; compact?: boolean }>()
const next = computed(() => levelMinutes[props.pet.level])
const percent = computed(() => next.value ? Math.min(100, props.pet.exp / next.value * 100) : 100)
</script>

<style scoped lang="scss">
@use "@/design/tokens.scss" as *;
.growth { margin-top: 12px; background: white; padding: 12px 14px; border-radius: 16px; text-align: left; }
.row { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px; font-size: $fs-sm; font-weight: $fw-heavy; color: $ink; }
.goal { color: $mint-d; }
.track { margin-top: 8px; background: #e9edf5; border-radius: 8px; overflow: hidden; }
.fill { height: 8px; border-radius: inherit; background: linear-gradient(90deg, #39bdb1, #74ddbd); }
.tip { margin-top: 8px; color: $ink2; font-size: $fs-xs; line-height: 1.6; }
</style>
