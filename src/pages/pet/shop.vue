<template>
  <view class="page">
    <AppStatusBar />
    <view class="head">
      <text class="back" @click="back">←</text>
      <text class="title">装扮小窝</text>
      <text class="wallet">🐾 {{ coin.balance }}</text>
    </view>
    <view class="scroll-area">
      <view class="shop-head">
        <text class="en">DECORATE / YOUR DESK</text>
        <view class="title">把工位布置成摸鱼圣地</view>
        <text class="desc">已拥有 {{ ownedCount }} / {{ decorations.length }} 件 · 攒猫币慢慢添置</text>
      </view>

      <view class="filter">
        <text
          v-for="f in filters"
          :key="f.key"
          class="f-chip"
          :class="{ on: activeFilter === f.key }"
          @click="activeFilter = f.key"
        >{{ f.label }}</text>
      </view>

      <view class="grid2">
        <view
          v-for="d in shownDecor"
          :key="d.id"
          class="item"
          :class="{ owned: decor.owns(d.id), equipped: isEquipped(d.id) }"
        >
          <view class="art" :class="d.tone">
            <image class="img" :src="d.uri" mode="aspectFit" />
            <text v-if="isEquipped(d.id)" class="flag on-flag">使用中</text>
            <text v-else-if="decor.owns(d.id)" class="flag owned-flag">已拥有</text>
          </view>
          <view class="meta">
            <text class="name">{{ d.name }}</text>
            <text class="slot">{{ slotText(d.slot) }}</text>
          </view>
          <text class="desc">{{ d.desc }}</text>
          <view class="action">
            <!-- 未拥有：购买 -->
            <text
              v-if="!decor.owns(d.id)"
              class="btn"
              :class="coin.balance >= d.price ? 'primary' : 'disabled'"
              @click="buy(d)"
            >{{ coin.balance >= d.price ? `购买 · ${d.price} 币` : `需要 ${d.price} 币` }}</text>
            <!-- 已拥有：装备 / 卸下 -->
            <text
              v-else
              class="btn"
              :class="isEquipped(d.id) ? 'using' : 'secondary'"
              @click="decor.equip(d.id)"
            >{{ isEquipped(d.id) ? '卸下' : '摆放' }}</text>
          </view>
        </view>
      </view>

      <text class="tip">猫币不够？去「今日」摸个鱼就有了 🐾</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import AppStatusBar from '@/components/AppStatusBar.vue'
import { decorations } from '@/data/decorations'
import type { DecorItem, DecorSlot } from '@/types'
import { useCoinStore } from '@/stores/coin'
import { useDecorStore } from '@/stores/decor'

const coin = useCoinStore()
const decor = useDecorStore()

const activeFilter = ref<'all' | DecorSlot>('all')
const filters: { key: 'all' | DecorSlot; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'floor', label: '地面' },
  { key: 'corner', label: '角落' },
  { key: 'wall', label: '墙面' },
]

const ownedCount = computed(() => decorations.filter((d) => decor.owns(d.id)).length)
const shownDecor = computed(() =>
  activeFilter.value === 'all'
    ? decorations
    : decorations.filter((d) => d.slot === activeFilter.value),
)

function isEquipped(id: string) {
  return Object.values(decor.equipped).includes(id)
}

function slotText(slot: DecorSlot) {
  return slot === 'floor' ? '地面' : slot === 'corner' ? '角落' : '墙面'
}

function buy(d: DecorItem) {
  if (decor.owns(d.id) || coin.balance < d.price) return
  if (!coin.spend(d.price)) {
    uni.showToast({ title: '猫币不够，去摸个鱼吧', icon: 'none' })
    return
  }
  decor.acquire(d.id)
  uni.showToast({ title: `已收入 ${d.name}`, icon: 'none' })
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
  .wallet { width: 60px; text-align: right; font-size: $fs-base; color: $coral-d; font-weight: $fw-bold; }
}
.shop-head { margin-top: 12px; }
.shop-head .en { display: block; font-size: $fs-xs - 1px; color: $violet; letter-spacing: 2px; font-weight: $fw-heavy; }
.shop-head .title { display: block; font-size: $fs-3xl; font-weight: $fw-black; margin-top: 2px; }
.shop-head .desc { display: block; font-size: $fs-sm; color: $ink2; margin-top: 4px; }

.filter { display: flex; gap: 8px; margin-top: 14px; }
.f-chip {
  padding: 5px 14px;
  font-size: $fs-sm;
  font-weight: $fw-bold;
  color: $ink2;
  background: #fff;
  border-radius: $r-pill;
  box-shadow: 0 2px 6px rgba(43, 45, 66, .05);
  &.on { background: $violet; color: #fff; }
}

.grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 14px; }
.item {
  background: #fff;
  border-radius: $r-lg;
  box-shadow: $shadow-card;
  overflow: hidden;
  text-align: center;
  padding-bottom: 10px;
  border: 2px solid transparent;
  &.equipped { border-color: $mint; }

  .art {
    height: 100px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    &.coral { background: $soft-coral; }
    &.mint { background: $soft-mint; }
    &.lemon { background: $soft-lemon; }
    &.blue { background: $soft-blue; }
    &.violet { background: #F1EBFF; }
    .img { width: 76px; height: 76px; display: block; }
    .flag {
      position: absolute;
      top: 8px;
      right: 8px;
      font-size: $fs-xs - 1px;
      font-weight: $fw-bold;
      padding: 2px 8px;
      border-radius: $r-pill;
      &.on-flag { background: $mint; color: #fff; }
      &.owned-flag { background: rgba(43, 45, 66, .5); color: #fff; }
    }
  }
  .meta { display: flex; align-items: baseline; justify-content: center; gap: 6px; margin-top: 4px; }
  .name { font-size: $fs-md; font-weight: $fw-black; }
  .slot { font-size: $fs-xs - 1px; color: $ink2; }
  .desc { display: block; font-size: $fs-xs; color: $ink2; margin: 4px 8px 8px; line-height: 1.4; min-height: 28px; }

  .action { padding: 0 10px; }
  .btn {
    display: block;
    border-radius: $r-md;
    padding: 7px 0;
    font-size: $fs-sm;
    font-weight: $fw-black;
    &.primary { background: $coral; color: #fff; box-shadow: $shadow-btn; }
    &.disabled { background: #eef1f7; color: $ink2; }
    &.secondary { background: $soft-blue; color: $blue; }
    &.using { background: $mint; color: #fff; }
  }
}

.tip { display: block; text-align: center; font-size: $fs-sm; color: $ink2; margin-top: 24px; }
</style>
