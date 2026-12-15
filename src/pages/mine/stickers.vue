<template>
  <view class="page">
    <AppStatusBar />
    <view class="head">
      <text class="back" @click="back">←</text>
      <text class="title">贴纸墙</text>
      <text class="wallet">{{ gotCount }} / 8</text>
    </view>
    <view class="scroll-area">
      <view class="colhead">
        <text class="en">WEEKLY STICKERS</text>
        <view class="title">本周摸鱼贴纸</view>
        <text class="desc">每做一次对应观察，就收集一张贴纸。</text>
      </view>

      <view class="stkgrid">
        <view v-for="s in stickers" :key="s.label" class="stk" :class="{ got: s.got }">
          <text class="s">{{ s.got ? s.emoji : '?' }}</text>
          <text class="small">{{ s.label }}</text>
          <text v-if="s.got" class="tick">✓</text>
        </view>
      </view>

      <view v-if="gotCount === 0" class="empty">
        <AppIcon :svg="emptySvg" :size="90" />
        <text>本周还没有贴纸</text>
        <text class="empty-sub">去今日页做一次观察吧</text>
      </view>
      <view v-else class="tip">贴纸每周一自动换新，别担心断签。</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import AppStatusBar from '@/components/AppStatusBar.vue'
import AppIcon from '@/components/AppIcon.vue'
import { emptySvg } from '@/data/svgs'
import { stickerDefs, stickerGot } from '@/data/stickers'
import { weekKeys } from '@/utils/time'
import { useCheckinStore } from '@/stores/checkin'

const checkin = useCheckinStore()

const stickers = computed(() => {
  const keys = weekKeys()
  const thisWeek = checkin.records.filter((r) => keys.includes(r.date))
  return stickerDefs.map((d) => ({
    label: d.label,
    emoji: d.emoji,
    got: stickerGot(d, thisWeek),
  }))
})
const gotCount = computed(() => stickers.value.filter((s) => s.got).length)

function back() { uni.navigateBack() }
</script>

<style scoped lang="scss">
@use "@/design/tokens.scss" as *;

.head {
  display: flex;
  align-items: center;
  padding: 12px $sp-5;
  .back { font-size: $fs-base; color: $ink2; width: 60px; }
  .title { flex: 1; text-align: center; font-size: $fs-lg; font-weight: $fw-black; }
  .wallet { width: 60px; text-align: right; font-size: $fs-base; color: $coral-d; font-weight: $fw-bold; }
}
.colhead { margin-top: 12px; }
.colhead .en { display: block; font-size: $fs-xs - 1px; color: $coral; letter-spacing: 2px; font-weight: $fw-heavy; }
.colhead .title { display: block; font-size: $fs-3xl; font-weight: $fw-black; margin-top: 2px; }
.colhead .desc { display: block; font-size: $fs-base; color: $ink2; margin-top: 4px; }

.stkgrid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-top: 18px; }
.stk {
  position: relative;
  aspect-ratio: 1;
  border-radius: $r-lg;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #eef1f7;
  box-shadow: $shadow-card;
  &.got { background: $soft-lemon; box-shadow: 0 4px 10px rgba(255, 224, 102, .3); }
  .s { font-size: 44px; font-weight: $fw-black; }
  .small { font-size: $fs-base; color: $ink2; margin-top: 8px; }
  .tick {
    position: absolute;
    top: 10px;
    right: 12px;
    color: $mint-d;
    font-size: $fs-xl;
    font-weight: $fw-black;
  }
}
.tip { text-align: center; font-size: $fs-sm; color: $ink2; margin-top: 24px; }
</style>
