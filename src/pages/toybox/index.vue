<template>
  <view class="page">
    <AppStatusBar />
    <view class="scroll-area">
      <view class="toyhead">
        <text class="watermark">PLAY</text>
        <text class="en">TOY BOX / 06</text>
        <view class="title">玩具箱</view>
        <text class="desc">电子摸鱼补充包 · 通关也能攒点猫币。</text>
      </view>

      <view class="random" @click="randomToy">
        <text class="dice">⚄</text>
        <view class="random-text">
          <text class="b">随机开一局</text>
          <text class="s">选择困难症专用，一键开摸</text>
        </view>
        <text class="arr">→</text>
      </view>

      <view class="toygrid">
        <ToyCard
          v-for="(item, i) in toys"
          :key="item.id"
          :item="item"
          :index="i + 1"
          :status="statusText(item)"
          @click="goPlay"
        />
      </view>
    </view>
    <AppTabBar :current="2" />
  </view>
</template>

<script setup lang="ts">
import { onShow } from '@dcloudio/uni-app'
import type { ToyItem } from '@/types'
import AppStatusBar from '@/components/AppStatusBar.vue'
import AppTabBar from '@/components/AppTabBar.vue'
import ToyCard from '@/components/ToyCard.vue'
import { toys } from '@/data/toys'
import { useCheckinStore } from '@/stores/checkin'
import { useCoinStore } from '@/stores/coin'
import { TOY_DAILY_CAP } from '@/utils/coin'

const checkin = useCheckinStore()
const coin = useCoinStore()
onShow(() => coin.ensureToday())

function statusText(item: ToyItem): string {
  const n = checkin.countToday(item.id, 'toy')
  return n > 0 ? `今日 ×${n}` : '今日未开张'
}

function goPlay(item: ToyItem) {
  if (!item.available) {
    uni.showToast({ title: '这款即将开放', icon: 'none' })
    return
  }
  uni.navigateTo({ url: `/pages/toy/play?id=${item.id}` })
}

function randomToy() {
  const playable = toys.filter((t) => t.available)
  const item = playable[Math.floor(Math.random() * playable.length)]
  if (checkin.todayToyEarned() >= TOY_DAILY_CAP) {
    uni.showToast({ title: '今日玩具猫币已满，随便玩', icon: 'none' })
  }
  uni.navigateTo({ url: `/pages/toy/play?id=${item.id}` })
}
</script>

<style scoped lang="scss">
@use "@/design/tokens.scss" as *;

.toyhead {
  position: relative;
  margin-top: 12px;

  .watermark { top: 2px; right: -6px; font-size: 44px; color: rgba(255, 107, 107, .1); }
  .en { display: block; font-size: $fs-xs - 1px; color: $coral; letter-spacing: 2px; font-weight: $fw-heavy; }
  .title { display: block; font-size: $fs-3xl; font-weight: $fw-black; margin-top: 2px; }
  .desc { display: block; font-size: $fs-base; color: $ink2; margin-top: 4px; }
}

.random {
  margin-top: 14px;
  background: $violet;
  color: #fff;
  border-radius: $r-lg;
  padding: $sp-4;
  display: flex;
  align-items: center;
  box-shadow: 0 6px 0 #7d5ce0, 0 10px 18px rgba(155, 123, 255, .3);

  .dice { font-size: 26px; font-weight: $fw-black; margin-right: 12px; }
  .random-text { flex: 1; }
  .random-text .b { display: block; font-size: $fs-lg; font-weight: $fw-heavy; }
  .random-text .s { display: block; font-size: $fs-xs; opacity: .85; margin-top: 2px; }
  .arr { font-size: $fs-2xl; }
}

.toygrid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 14px;
}
</style>
