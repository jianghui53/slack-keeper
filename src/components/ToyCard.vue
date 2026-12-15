<template>
  <view class="toy" :class="{ locked: !item.available }" @click="$emit('click', item)">
    <view class="art" :class="'t-' + item.tone">
      <text class="tag">NO.{{ index }}</text>
      <text class="time">{{ item.durationMin }}分钟</text>
      <AppIcon :svg="toySvg(item.id)" :size="64" />
    </view>
    <view class="body">
      <text class="name">{{ item.name }}</text>
      <text class="en2">{{ item.enLabel }}</text>
      <text class="desc">{{ item.desc }}</text>
      <view class="foot">
        <text class="rw">{{ item.available ? '+' + item.coin + ' 币' : '即将开放' }}</text>
        <text class="st">{{ status }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import type { ToyItem } from '@/types'
import { toySvg } from '@/data/svgs'
import AppIcon from './AppIcon.vue'

defineProps<{ item: ToyItem; index: number; status: string }>()
defineEmits<{ click: [item: ToyItem] }>()
</script>

<style scoped lang="scss">
@use "@/design/tokens.scss" as *;

.toy {
  background: #fff;
  border-radius: $r-lg;
  overflow: hidden;
  box-shadow: 0 5px 14px rgba(43, 45, 66, .08);
  position: relative;

  &.locked .art { filter: grayscale(.6); opacity: .7; }

  .art {
    height: 82px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
  }
  .t-coral { background: $soft-coral; }
  .t-mint { background: $soft-mint; }
  .t-blue { background: $soft-blue; }
  .t-lemon { background: $soft-lemon; }

  .tag {
    position: absolute;
    top: 7px;
    left: 8px;
    font-size: $fs-xs - 1px;
    font-weight: $fw-heavy;
    background: #fff;
    border-radius: $r-sm;
    padding: 2px 6px;
  }
  .time {
    position: absolute;
    top: 7px;
    right: 7px;
    font-size: $fs-xs - 1px;
    font-weight: $fw-heavy;
    background: $ink;
    color: #fff;
    border-radius: 9px;
    padding: 3px 7px;
  }
  .body { padding: 9px 10px 10px; }
  .name { display: block; font-size: $fs-lg - 1px; font-weight: $fw-black; }
  .en2 {
    display: block;
    font-size: $fs-xs - 2px;
    letter-spacing: 1.5px;
    color: $ink2;
    font-weight: $fw-heavy;
    margin-top: 1px;
  }
  .desc {
    display: block;
    font-size: $fs-sm - 1px;
    color: $ink2;
    line-height: 1.35;
    margin: 5px 0 7px;
    height: 27px;
    overflow: hidden;
  }
  .foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px dashed $line;
    padding-top: 6px;
  }
  .rw { font-size: $fs-sm; font-weight: $fw-black; color: $coral-d; }
  .st { font-size: $fs-xs - 1px; color: $ink2; }
}
</style>
