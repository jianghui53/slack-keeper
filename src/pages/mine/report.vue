<template>
  <view class="page">
    <AppStatusBar />
    <view class="head">
      <text class="back" @click="back">←</text>
      <text class="title">观察报告</text>
      <text class="tag">已阅</text>
    </view>
    <view class="scroll-area">
      <view class="rdark">
        <text class="watermark">LOG</text>
        <text class="en">OBSERVE TIME / 今日观察</text>
        <view class="clock">{{ stats.minutes }}<small>′</small></view>
        <text class="rline">今日进账 {{ stats.coin }} 猫币 · 观察浓度 {{ density }}%</text>
        <view class="rbar"><view class="rbar-fill" :style="{ width: density + '%' }"></view></view>
        <view class="rnums">
          <view><text class="b">{{ stats.count }}</text><text class="s">完成观察</text></view>
          <view><text class="b">{{ stats.toyCount }}</text><text class="s">玩具箱</text></view>
          <view><text class="b">{{ coin.todayEarned }}</text><text class="s">今日猫币</text></view>
        </view>
        <view class="ryellow" @click="coming">生成今日观察小报 →</view>
      </view>

      <view class="week">
        <view class="week-head">
          <view>
            <text class="en">THIS WEEK / 7 DAYS</text>
            <text class="b">本周趋势</text>
          </view>
          <text class="total">共 {{ weekTotal }} 分钟</text>
        </view>
        <view v-if="weekTotal > 0" class="bars">
          <view v-for="(d, i) in week" :key="i" class="bar-col">
            <view class="b" :style="{ height: d.h + 'px', background: d.color }"></view>
            <text class="day">{{ d.label }}</text>
          </view>
        </view>
        <view v-else class="empty">
          <AppIcon :svg="emptySvg" :size="80" />
          <text>本周还没有观察记录</text>
          <text class="empty-sub">去今日页开始一次观察吧</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { DateKey } from '@/types'
import AppStatusBar from '@/components/AppStatusBar.vue'
import AppIcon from '@/components/AppIcon.vue'
import { emptySvg } from '@/data/svgs'
import { weekKeys } from '@/utils/time'
import { useCheckinStore } from '@/stores/checkin'
import { useCoinStore } from '@/stores/coin'

const checkin = useCheckinStore()
const coin = useCoinStore()
const stats = computed(() => checkin.todayStats())
const density = computed(() => Math.min(100, Math.round((stats.value.minutes / 60) * 100)))

const colors = ['#3FCFC0', '#4A5CFF', '#3FCFC0', '#FF6B6B', '#4A5CFF', '#FF6B6B', '#9B7BFF']
const WEEKDAY_LABELS = ['日', '一', '二', '三', '四', '五', '六']
function weekdayLabel(key: DateKey): string {
  const [y, m, d] = key.split('-').map(Number)
  return WEEKDAY_LABELS[new Date(y, m - 1, d).getDay()] ?? ''
}
const week = computed(() => {
  const keys = weekKeys()
  const values = keys.map((k) => checkin.minutesByDate(k))
  const max = Math.max(...values, 1)
  const lastIdx = keys.length - 1
  return keys.map((k, i) => ({
    // 最后一根是今天，标“今”；其余按真实星期显示，避免周中时标签错位。
    label: i === lastIdx ? '今' : weekdayLabel(k),
    value: values[i],
    h: Math.max(4, Math.round((values[i] / max) * 74)),
    color: colors[i % colors.length],
  }))
})
const weekTotal = computed(() => week.value.reduce((sum, d) => sum + d.value, 0))

function coming() {
  uni.showToast({ title: '小报生成即将开放', icon: 'none' })
}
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
  .tag { width: 60px; text-align: right; font-size: $fs-sm; color: $coral-d; font-weight: $fw-bold; }
}

.rdark {
  margin-top: 14px;
  background: $ink;
  border-radius: 20px;
  padding: 18px $sp-4;
  color: #fff;
  position: relative;
  overflow: hidden;

  .watermark { @include watermark(rgba(255, 255, 255, .05), 40px); top: -6px; right: 10px; }
  .en { display: block; font-size: $fs-xs - 1px; color: #aab0c8; letter-spacing: 1.5px; font-weight: $fw-bold; }
  .clock { font-size: $fs-num; font-weight: $fw-black; letter-spacing: 1px; margin-top: 8px; }
  .clock small { font-size: $fs-lg; color: $lemon; }
  .rline { display: block; font-size: $fs-sm; color: #c2c7db; margin-top: 4px; }
  .rbar { height: 6px; background: #3a3d55; border-radius: 5px; margin-top: 16px; overflow: hidden; }
  .rbar-fill { height: 100%; width: 34%; background: $mint; border-radius: 5px; }
  .rnums { display: flex; justify-content: space-around; margin-top: 18px; text-align: center; }
  .rnums .b { display: block; font-size: $fs-2xl; font-weight: $fw-black; }
  .rnums .s { display: block; font-size: $fs-xs; color: #aab0c8; }
  .ryellow {
    margin-top: 16px;
    background: $lemon;
    color: $ink;
    border-radius: $r-md;
    padding: 12px;
    text-align: center;
    font-size: $fs-md;
    font-weight: $fw-black;
  }
}

.week {
  margin-top: 12px;
  background: #fff;
  border-radius: $r-lg;
  padding: 14px 12px;
  box-shadow: $shadow-card;

  .week-head { display: flex; justify-content: space-between; align-items: flex-end; }
  .week-head .en { display: block; font-size: $fs-xs - 1px; color: $ink2; letter-spacing: 2px; font-weight: $fw-heavy; }
  .week-head .b { display: block; font-size: $fs-2xl; font-weight: $fw-black; }
  .total { font-size: $fs-sm; color: $ink2; }
}
.bars { display: flex; align-items: flex-end; justify-content: space-between; height: 96px; margin-top: 12px; }
.bar-col { text-align: center; flex: 1; }
.bar-col .b { width: 18px; border-radius: 6px 6px 3px 3px; margin: 0 auto; }
.bar-col .day { display: block; font-size: $fs-xs - 1px; color: $ink2; margin-top: 4px; }
</style>
