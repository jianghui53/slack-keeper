<template>
  <view class="page">
    <AppStatusBar />
    <view class="head">
      <text class="back" @click="back">←</text>
      <text class="title">伙伴图鉴</text>
      <text class="wallet">🐾 {{ coin.balance }}</text>
    </view>
    <view class="scroll-area">
      <view class="shop-head">
        <text class="en">BREEDS / COLLECTION</text>
        <view class="title">收集你的摸鱼搭子</view>
        <text class="desc">已拥有 {{ ownedCount }} / {{ visibleBreeds.length }} 只 · 每只都从奶崽开始养</text>
      </view>

      <view class="grid2">
        <view
          v-for="b in visibleBreeds"
          :key="b.id"
          class="item"
          :class="{ lock: !user.owns(b.id) }"
        >
          <view class="art">
            <PetAvatar :breed="b.id" :size="96" :animate="false" />
            <text v-if="!user.owns(b.id)" class="lock-badge">未解锁</text>
          </view>
          <view class="meta">
            <text class="name">{{ b.name }}</text>
            <text class="rarity" :class="b.rarity">{{ rarityText(b.rarity) }}</text>
          </view>
          <text class="desc">{{ b.desc }}</text>

          <!-- 已拥有：展示养成等级与属性 -->
          <view v-if="user.owns(b.id)" class="stats-mini">
            <text class="lv">LV.{{ petOf(b.id).level }}</text>
            <view class="mini">
              <view class="mi" v-for="a in attrs" :key="a.key">
                <text class="v">{{ petOf(b.id)[a.key] }}</text>
                <view class="track"><view class="fill" :style="{ width: petOf(b.id)[a.key] + '%', background: a.color }"></view></view>
              </view>
            </view>
          </view>

          <!-- 已拥有 -->
          <view v-if="user.owns(b.id)" class="action">
            <text v-if="user.activePet === b.id" class="btn disabled">当前陪伴</text>
            <text v-else class="btn primary" @click="switchTo(b.id)">切换</text>
          </view>

          <!-- 购买解锁 -->
          <view v-else-if="b.unlockType === 'buy'" class="action">
            <text
              class="btn"
              :class="coin.balance >= b.price ? 'primary' : 'disabled'"
              @click="buy(b)"
            >{{ coin.balance >= b.price ? `购买 · ${b.price} 币` : `需要 ${b.price} 币` }}</text>
          </view>

          <!-- 成就解锁（累计观察时长） -->
          <view v-else-if="b.unlockType === 'achievement'" class="action">
            <text class="btn disabled">{{ totalMinutes }} / {{ b.unlockTarget }} 分钟</text>
          </view>

          <!-- 连签等其它解锁（暂未开放） -->
          <view v-else class="action">
            <text class="btn disabled">即将开放</text>
          </view>
        </view>
      </view>

      <!-- 物种预告：狗狗线尚未开放，先在图鉴里预留位置 -->
      <view v-if="comingSoonBreeds.length" class="soon">
        <text class="en">COMING SOON</text>
        <view class="title">更多物种筹备中</view>
        <view class="grid2">
          <view
            v-for="b in comingSoonBreeds"
            :key="b.id"
            class="item lock"
          >
            <view class="art">
              <PetAvatar :breed="b.id" :size="96" :animate="false" />
              <text class="lock-badge">未解锁</text>
            </view>
            <view class="meta">
              <text class="name">{{ b.name }}</text>
              <text class="rarity">{{ speciesOf(b.id).speciesName }}</text>
            </view>
            <text class="desc">{{ b.desc }}</text>
            <view class="action">
              <text class="btn disabled">即将开放</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import AppStatusBar from '@/components/AppStatusBar.vue'
import PetAvatar from '@/components/PetAvatar.vue'
import { visibleBreeds, comingSoonBreeds, speciesOf } from '@/data/pets'
import type { BreedDef, BreedRarity } from '@/types'
import { behaviors } from '@/data/behaviors'
import { useUserStore } from '@/stores/user'
import { useCoinStore } from '@/stores/coin'
import { usePetStore } from '@/stores/pet'
import { useCheckinStore } from '@/stores/checkin'

const user = useUserStore()
const coin = useCoinStore()
const petStore = usePetStore()
const checkin = useCheckinStore()

const ownedCount = computed(() => visibleBreeds.filter((b) => user.owns(b.id)).length)

// 图鉴卡片里展示的属性项（顺序与小窝一致）。
const attrs = [
  { key: 'satiety', color: '#FF6B6B' },
  { key: 'mood', color: '#3FCFC0' },
  { key: 'bond', color: '#FFE066' },
  { key: 'cleanliness', color: '#4A5CFF' },
]
function petOf(id: string) {
  return petStore.view(id)
}

// 累计行为观察总分钟（用于成就类品种解锁展示）。
const totalMinutes = computed(() =>
  checkin.records
    .filter((r) => r.kind === 'behavior')
    .reduce((sum, r) => sum + (behaviors.find((b) => b.id === r.itemId)?.durationMin ?? 0), 0),
)

function rarityText(r: BreedRarity): string {
  return r === 'epic' ? '史诗' : r === 'rare' ? '稀有' : '普通'
}

function switchTo(id: string) {
  user.setActive(id)
  uni.showToast({ title: `已切换到${user.activeBreedName}`, icon: 'none' })
}

function buy(b: BreedDef) {
  if (user.owns(b.id) || coin.balance < b.price) return
  if (!coin.spend(b.price)) {
    uni.showToast({ title: '猫币不够，去摸个鱼吧', icon: 'none' })
    return
  }
  user.unlock(b.id)
  // 新建一只 1 级宠物（每个解锁品种独立养成，从奶崽开始）。
  petStore.get(b.id)
  user.setActive(b.id)
  uni.showToast({ title: `结缘成功！获得了${b.name}`, icon: 'none' })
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

.soon { margin-top: 26px; }
.soon .en { display: block; font-size: $fs-xs - 1px; color: $violet; letter-spacing: 2px; font-weight: $fw-heavy; }
.soon .title { display: block; font-size: $fs-2xl; font-weight: $fw-black; margin-top: 2px; }

.grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 14px; }
.item {
  background: #fff;
  border-radius: $r-lg;
  box-shadow: $shadow-card;
  overflow: hidden;
  text-align: center;
  padding-bottom: 10px;
  position: relative;
  &.lock .art { filter: grayscale(1); opacity: .65; }

  .art {
    height: 104px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    .lock-badge {
      position: absolute;
      top: 8px;
      right: 8px;
      font-size: $fs-xs - 1px;
      color: #fff;
      background: rgba(43, 45, 66, .55);
      border-radius: $r-pill;
      padding: 2px 8px;
      font-weight: $fw-bold;
    }
  }
  .meta { display: flex; align-items: baseline; justify-content: center; gap: 6px; margin-top: 2px; }
  .name { font-size: $fs-md; font-weight: $fw-black; }
  .rarity {
    font-size: $fs-xs - 1px;
    font-weight: $fw-bold;
    padding: 1px 6px;
    border-radius: $r-pill;
    &.common { background: $soft-mint; color: $mint-d; }
    &.rare { background: $soft-blue; color: $blue; }
    &.epic { background: #F1EBFF; color: $violet; }
  }
  .desc { display: block; font-size: $fs-xs; color: $ink2; margin: 3px 8px 6px; line-height: 1.4; min-height: 30px; }

  .stats-mini {
    margin: 2px 10px 6px;
    background: #f6f8fc;
    border-radius: 10px;
    padding: 5px 8px;
    .lv { display: block; font-size: $fs-xs - 1px; color: $mint-d; font-weight: $fw-heavy; }
    .mini { display: grid; grid-template-columns: 1fr 1fr; gap: 2px 8px; margin-top: 3px; }
    .mi { display: flex; align-items: center; gap: 4px; }
    .v { font-size: 9px; color: $ink2; font-weight: $fw-bold; width: 16px; }
    .track { flex: 1; height: 4px; background: #e4e8f1; border-radius: 3px; overflow: hidden; }
    .fill { display: block; height: 100%; border-radius: 3px; }
  }

  .action { padding: 0 10px; }
  .btn {
    display: block;
    border-radius: $r-md;
    padding: 7px 0;
    font-size: $fs-sm;
    font-weight: $fw-black;
    &.primary { background: $coral; color: #fff; box-shadow: $shadow-btn; }
    &.disabled { background: #eef1f7; color: $ink2; }
  }
}
</style>
