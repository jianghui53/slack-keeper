<template>
  <view class="page">
    <AppStatusBar />
    <view class="scroll-area">
      <!-- 品牌头 -->
      <view class="brand">
        <view class="logo">研</view>
        <view class="brand-text">
          <text class="b">摸鱼研究所</text>
          <text class="en">SLACK LAB</text>
        </view>
        <view class="state"><text class="dot"></text>实验中</view>
      </view>

      <!-- Hero -->
      <view class="hero">
        <text class="watermark">OBSERVE</text>
        <view class="hero-h1">今日<text class="hi">观察记录</text></view>
        <text class="lead">续命一口，也是正经实验。记录你今天的小小摸鱼。</text>
        <view class="note">研究员，今天想撸{{ user.activeBreedName }}吗？</view>
        <view class="pet-art">
          <PetAvatar :breed="user.activePet" :size="132" />
        </view>
      </view>

      <!-- 猫币条 -->
      <CoinBar :balance="coin.balance" :today-earned="coin.todayEarned" @go="goPet" />

      <!-- 主 CTA -->
      <view class="bigcta" @click="randomObserve">✦ 开始一次观察 <text class="cta-tag">随机</text></view>

      <!-- 样本状态 -->
      <view class="section-head">
        <view>
          <text class="en">TODAY'S LOG / 001</text>
          <view class="title">今日观察记录</view>
        </view>
        <text class="more" @click="goReport">查看报告 →</text>
      </view>
      <view class="daycard">
        <view class="row">
          <text class="b">样本状态</text>
          <text class="sub">LV.{{ currentPet.level }} {{ levelName }} · 精神良好</text>
        </view>
        <view class="stats">
          <view class="stat">
            <text class="n">{{ stats.minutes }}<small>分</small></text>
            <text class="s">观察时长</text>
          </view>
          <view class="stat g">
            <text class="n">{{ stats.count }}<small>次</small></text>
            <text class="s">完成观察</text>
          </view>
          <view class="stat y">
            <text class="n">{{ coin.todayEarned }}</text>
            <text class="s">今日猫币</text>
          </view>
        </view>
      </view>

      <!-- 快速观察 -->
      <view class="section-head">
        <view>
          <text class="en">QUICK OBSERVE</text>
          <view class="title">快速观察</view>
        </view>
      </view>
      <view class="quick">
        <view v-for="item in quickItems" :key="item.id" class="q" @click="goCheckin(item)">
          <AppIcon :svg="behaviorSvg(item.icon)" :size="38" />
          <text class="qname">{{ item.name }}</text>
          <text class="qsub">{{ item.durationMin }} 分钟</text>
          <text class="rw">+{{ item.coin }} 币</text>
        </view>
      </view>
    </view>
    <AppTabBar :current="0" />
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import type { BehaviorItem } from '@/types'
import AppStatusBar from '@/components/AppStatusBar.vue'
import AppTabBar from '@/components/AppTabBar.vue'
import AppIcon from '@/components/AppIcon.vue'
import CoinBar from '@/components/CoinBar.vue'
import PetAvatar from '@/components/PetAvatar.vue'
import { behaviors, quickBehaviorIds } from '@/data/behaviors'
import { speciesOf } from '@/data/pets'
import { behaviorSvg } from '@/data/svgs'
import { useUserStore } from '@/stores/user'
import { useCoinStore } from '@/stores/coin'
import { useCheckinStore } from '@/stores/checkin'
import { usePetStore } from '@/stores/pet'

const user = useUserStore()
const coin = useCoinStore()
const checkin = useCheckinStore()
const petStore = usePetStore()

const quickItems: BehaviorItem[] = quickBehaviorIds
  .map((id) => behaviors.find((b) => b.id === id))
  .filter((b): b is BehaviorItem => !!b)

const stats = computed(() => checkin.todayStats())
const currentPet = computed(() => petStore.view(user.activePet))
const levelName = computed(() => speciesOf(user.activePet).levelNames[currentPet.value.level - 1])

onShow(() => coin.ensureToday())

function goCheckin(item: BehaviorItem) {
  const left = checkin.cooldownLeftMin(item.id, item.cooldownMin)
  if (left > 0) {
    uni.showToast({ title: `${left} 分钟后可再来`, icon: 'none' })
    return
  }
  uni.navigateTo({ url: `/pages/checkin/index?id=${item.id}&kind=behavior` })
}

function randomObserve() {
  const candidates = behaviors.filter(
    (b) => checkin.cooldownLeftMin(b.id, b.cooldownMin) === 0
      && checkin.countToday(b.id, 'behavior') < b.dailyLimit,
  )
  if (!candidates.length) {
    uni.showToast({ title: '今日观察都做完啦，明天再来', icon: 'none' })
    return
  }
  const item = candidates[Math.floor(Math.random() * candidates.length)]
  uni.navigateTo({ url: `/pages/checkin/index?id=${item.id}&kind=behavior` })
}

function goPet() { uni.reLaunch({ url: '/pages/pet/home' }) }
function goReport() { uni.navigateTo({ url: '/pages/mine/report' }) }
</script>

<style scoped lang="scss">
@use "@/design/tokens.scss" as *;

.brand {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: $sp-4;

  .logo {
    width: 40px;
    height: 40px;
    border-radius: 13px;
    background: $blue;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: $fs-2xl;
    font-weight: $fw-black;
    transform: rotate(-5deg);
    box-shadow: 0 4px 10px rgba(74, 92, 255, .3);
  }
  .brand-text .b { display: block; font-size: $fs-lg; font-weight: $fw-heavy; }
  .brand-text .en { display: block; font-size: $fs-xs - 1px; color: $ink2; letter-spacing: 2px; font-weight: $fw-bold; }
  .state {
    margin-left: auto;
    background: $soft-mint;
    color: $mint-d;
    font-size: $fs-sm;
    font-weight: $fw-bold;
    padding: 5px 11px;
    border-radius: $r-pill;
    .dot { width: 6px; height: 6px; background: $mint; border-radius: 50%; display: inline-block; margin-right: 4px; }
  }
}

.hero {
  position: relative;
  margin-top: $sp-4 + 2px;
  min-height: 176px;

  .watermark { top: -6px; left: -4px; }
  .hero-h1 {
    font-size: $fs-num;
    line-height: 1.1;
    font-weight: $fw-black;
    position: relative;
    z-index: 2;
    .hi { color: $blue; }
  }
  .lead { display: block; font-size: $fs-md; color: $ink2; margin-top: $sp-2; position: relative; z-index: 2; }
  .note {
    position: absolute;
    right: 6px;
    top: 126px;
    z-index: 3;
    background: $soft-coral;
    color: $coral-d;
    font-size: $fs-sm;
    font-weight: $fw-bold;
    padding: 7px 10px;
    border-radius: 10px 10px 10px 2px;
    transform: rotate(3deg);
  }
  .pet-art { position: absolute; right: -2px; top: -4px; width: 132px; height: 132px; z-index: 1; }
}

.bigcta {
  margin-top: 14px;
  background: $coral;
  color: #fff;
  border-radius: $r-lg;
  text-align: center;
  font-size: $fs-lg;
  font-weight: $fw-black;
  letter-spacing: 1px;
  padding: $sp-4;
  box-shadow: $shadow-btn;

  .cta-tag {
    background: rgba(255, 255, 255, .22);
    border-radius: $r-sm;
    padding: 2px 8px;
    font-size: $fs-sm;
    margin-left: 8px;
    font-weight: $fw-medium;
  }
}

.daycard {
  margin-top: 11px;
  @include card;
  padding: 14px;

  .row { display: flex; justify-content: space-between; align-items: center; }
  .row .b { font-size: $fs-md; font-weight: $fw-heavy; }
  .row .sub { font-size: $fs-sm; color: $ink2; }
  .stats { display: flex; gap: $sp-2; margin-top: 12px; }
  .stat {
    flex: 1;
    background: $soft-blue;
    border-radius: $r-md;
    padding: 10px;
    text-align: center;
    .n { display: block; font-size: 20px; font-weight: $fw-black; }
    .n small { font-size: $fs-sm; }
    .s { display: block; font-size: $fs-xs; color: $ink2; }
    &.g { background: $soft-mint; }
    &.y { background: $soft-lemon; }
  }
}

.quick {
  display: flex;
  gap: 10px;
  margin-top: 12px;

  .q {
    flex: 1;
    background: #fff;
    border-radius: 14px;
    padding: 11px 8px;
    text-align: center;
    box-shadow: 0 5px 14px rgba(43, 45, 66, .07);
    border: 2px solid transparent;
    &:nth-child(1) { border-color: $soft-coral; }
    &:nth-child(2) { border-color: $soft-mint; }
    &:nth-child(3) { border-color: $soft-blue; }

    .qname { display: block; font-size: $fs-base; font-weight: $fw-heavy; }
    .qsub { display: block; font-size: $fs-xs; color: $ink2; }
    .rw { display: block; font-size: $fs-sm; color: $coral-d; font-weight: $fw-black; margin-top: 4px; }
  }
}
</style>
