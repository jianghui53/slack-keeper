<template>
  <view class="page">
    <AppStatusBar />
    <view class="scroll-area">
      <view class="listhead">
        <text class="watermark">ITEMS</text>
        <text class="en">OBSERVATION ITEMS / 08</text>
        <view class="title">十八般摸鱼</view>
        <text class="desc">挑一个，理直气壮地去做。</text>
      </view>

      <view class="filters">
        <view
          v-for="f in filters"
          :key="f.key"
          class="pill"
          :class="{ on: activeFilter === f.key }"
          @click="activeFilter = f.key"
        >{{ f.label }}</view>
      </view>

      <view v-if="filtered.length" class="grid2">
        <BehaviorCard
          v-for="(item, i) in filtered"
          :key="item.id"
          :item="item"
          :index="behaviors.findIndex((b) => b.id === item.id) + 1"
          :status="statusText(item)"
          :cooldown="checkin.cooldownLeftMin(item.id, item.cooldownMin)"
          @click="goCheckin"
        />
      </view>
      <view v-else class="empty">
        <AppIcon :svg="emptySvg" :size="90" />
        <text>这个时长暂时没有观察项目</text>
        <text class="empty-sub">换个筛选看看，或者先喝口水？</text>
      </view>
    </view>
    <AppTabBar :current="1" />
  </view>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import type { BehaviorItem } from '@/types'
import AppStatusBar from '@/components/AppStatusBar.vue'
import AppTabBar from '@/components/AppTabBar.vue'
import AppIcon from '@/components/AppIcon.vue'
import BehaviorCard from '@/components/BehaviorCard.vue'
import { behaviors } from '@/data/behaviors'
import { emptySvg } from '@/data/svgs'
import { useCheckinStore } from '@/stores/checkin'

const checkin = useCheckinStore()
const activeFilter = ref('all')
const filters = [
  { key: 'all', label: '全部' },
  { key: 'short', label: '1 分钟' },
  { key: 'mid', label: '5 分钟' },
  { key: 'long', label: '10 分钟+' },
]

// 让冷却剩余时间随时钟刷新（不依赖页面重进）
const tick = ref(Date.now())
let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => { timer = setInterval(() => { tick.value = Date.now() }, 30000) })
onUnmounted(() => { if (timer) clearInterval(timer) })

const filtered = computed(() => {
  void tick.value
  return behaviors.filter((b) => {
    if (activeFilter.value === 'short') return b.durationMin <= 2
    if (activeFilter.value === 'mid') return b.durationMin >= 5 && b.durationMin < 10
    if (activeFilter.value === 'long') return b.durationMin >= 10
    return true
  })
})

function statusText(item: BehaviorItem): string {
  void tick.value
  const left = checkin.cooldownLeftMin(item.id, item.cooldownMin)
  if (left > 0) return `冷却 ${left} 分钟`
  const count = checkin.countToday(item.id, 'behavior')
  if (count >= item.dailyLimit) return '今日已完成'
  return count > 0 ? `已 ×${count}` : '未开始'
}

function goCheckin(item: BehaviorItem) {
  void tick.value
  const left = checkin.cooldownLeftMin(item.id, item.cooldownMin)
  if (left > 0) {
    uni.showToast({ title: `${left} 分钟后可再来`, icon: 'none' })
    return
  }
  if (checkin.countToday(item.id, 'behavior') >= item.dailyLimit) {
    uni.showToast({ title: '今日次数已满，明天再来', icon: 'none' })
    return
  }
  uni.navigateTo({ url: `/pages/checkin/index?id=${item.id}&kind=behavior` })
}
</script>

<style scoped lang="scss">
@use "@/design/tokens.scss" as *;

.listhead {
  position: relative;
  margin-top: 12px;
  padding-top: 4px;

  .watermark { top: 0; right: -10px; font-size: 46px; }
  .en { display: block; font-size: $fs-xs - 1px; color: $blue; letter-spacing: 2px; font-weight: $fw-heavy; }
  .title { display: block; font-size: $fs-3xl; font-weight: $fw-black; margin-top: 2px; }
  .desc { display: block; font-size: $fs-base; color: $ink2; margin-top: 4px; }
}

.filters {
  display: flex;
  gap: 7px;
  margin: 14px 0 4px;
  flex-wrap: wrap;
}

.grid2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 12px;
}
</style>
