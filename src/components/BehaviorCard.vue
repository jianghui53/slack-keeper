<template>
  <view class="bcard" :class="{ disabled: cooldown > 0 }" @click="$emit('click', item)">
    <view class="top" :class="'t-' + item.tone">
      <text class="no">NO.{{ index }}</text>
      <text class="dur">{{ item.durationMin }}分钟</text>
      <AppIcon :svg="behaviorSvg(item.icon)" :size="58" />
    </view>
    <view class="body">
      <text class="en2">{{ item.enLabel }}</text>
      <text class="name">{{ item.name }}</text>
      <text class="desc">{{ item.desc }}</text>
      <view class="foot">
        <text class="rw">+{{ item.coin }} 币</text>
        <text class="st">{{ status }}</text>
        <text class="go">→</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import type { BehaviorItem } from '@/types'
import { behaviorSvg } from '@/data/svgs'
import AppIcon from './AppIcon.vue'

defineProps<{
  item: BehaviorItem
  index: number
  status: string
  cooldown?: number
}>()
defineEmits<{ click: [item: BehaviorItem] }>()
</script>

<style scoped lang="scss">
@use "@/design/tokens.scss" as *;

.bcard {
  background: #fff;
  border-radius: $r-lg;
  overflow: hidden;
  box-shadow: 0 5px 14px rgba(43, 45, 66, .08);
  position: relative;

  &.disabled { opacity: .55; }

  .top {
    height: 76px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }
  .t-coral { background: $soft-coral; }
  .t-mint { background: $soft-mint; }
  .t-blue { background: $soft-blue; }
  .t-lemon { background: $soft-lemon; }

  .no {
    position: absolute;
    top: 7px;
    left: 9px;
    font-size: $fs-xs - 1px;
    font-weight: $fw-heavy;
    color: $ink2;
    background: rgba(255, 255, 255, .75);
    padding: 2px 6px;
    border-radius: $r-sm;
  }
  .dur {
    position: absolute;
    top: 7px;
    right: 7px;
    font-size: $fs-xs - 1px;
    font-weight: $fw-heavy;
    background: $ink;
    color: #fff;
    padding: 3px 8px;
    border-radius: 9px;
  }
  .body { padding: 9px 10px 10px; }
  .en2 {
    display: block;
    font-size: $fs-xs - 2px;
    letter-spacing: 1.5px;
    color: $ink2;
    font-weight: $fw-heavy;
  }
  .name {
    display: block;
    font-size: $fs-lg - 1px;
    font-weight: $fw-black;
    margin: 2px 0 4px;
  }
  .desc {
    display: block;
    font-size: $fs-sm - 1px;
    color: $ink2;
    line-height: 1.4;
    height: 28px;
    overflow: hidden;
  }
  .foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 7px;
    padding-top: 7px;
    border-top: 1px dashed $line;
  }
  .rw { font-size: $fs-base; font-weight: $fw-black; color: $coral-d; }
  .st { font-size: $fs-xs - 1px; color: $ink2; }
  .go {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: $ink;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: $fs-base;
  }
}
</style>
