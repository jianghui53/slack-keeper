<template>
  <view class="tabbar">
    <view
      v-for="(tab, i) in tabs"
      :key="i"
      class="tab"
      :class="{ on: current === i }"
      @click="go(i)"
    >
      <AppIcon :svg="tabSvg(i, current === i)" :size="23" />
      <text class="label">{{ tab }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { tabSvg } from '@/data/svgs'
import AppIcon from './AppIcon.vue'

defineProps<{ current: number }>()

const tabs = ['今日', '观察', '玩具箱', '小窝', '我的']
const paths = [
  '/pages/today/index',
  '/pages/observe/index',
  '/pages/toybox/index',
  '/pages/pet/home',
  '/pages/mine/index',
]

function go(index: number) {
  uni.reLaunch({ url: paths[index] })
}
</script>

<style scoped lang="scss">
@use "@/design/tokens.scss" as *;

.tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 76px;
  background: rgba(255, 255, 255, .97);
  border-top: 1px solid $line;
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 8px 4px 12px;
  z-index: 20;

  .tab {
    width: 20%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    font-size: $fs-xs;
    color: $ink2;
    line-height: 1.4;

    .label { display: block; margin-top: 3px; }
    &.on { color: $blue; font-weight: $fw-heavy; }
  }
}
</style>
