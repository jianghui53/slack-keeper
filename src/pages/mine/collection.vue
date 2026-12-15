<template>
  <view class="page">
    <AppStatusBar />
    <view class="head">
      <text class="back" @click="back">←</text>
      <text class="title">样本档案</text>
      <text class="wallet">LV.{{ pet.level }}</text>
    </view>
    <view class="scroll-area">
      <view class="colhead">
        <text class="en">SPECIMEN FILE / 09</text>
        <view class="title">{{ def.speciesName }}图鉴</view>
        <text class="desc">累计 LV.{{ pet.level }} / 9 · 攒够观察时长解锁新样本</text>
      </view>

      <view class="colgrid">
        <view
          v-for="(name, i) in def.levelNames"
          :key="name"
          class="pc"
          :class="{ on: pet.level === i + 1, lock: !unlocked(i) }"
        >
          <PetAvatar :breed="user.activePet" :size="56" />
          <text class="b">{{ name }}</text>
          <text v-if="pet.level === i + 1" class="cur">当前</text>
          <text v-else-if="unlocked(i)" class="sub">已解锁</text>
          <text v-else class="sub">{{ levelHint(i) }}</text>
        </view>
      </view>

      <view class="sticker-head">
        <view>
          <text class="en">WEEKLY STICKERS</text>
          <text class="b">贴纸墙</text>
        </view>
        <text class="more" @click="goStickers">查看全部 →</text>
      </view>
      <view class="stkgrid">
        <view v-for="s in stickers" :key="s.label" class="stk" :class="{ got: s.got }">
          <text class="s">{{ s.got ? s.emoji : '?' }}</text>
          <text class="small">{{ s.label }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import AppStatusBar from '@/components/AppStatusBar.vue'
import PetAvatar from '@/components/PetAvatar.vue'
import { speciesOf, levelMinutes } from '@/data/pets'
import { stickerDefs, stickerGot } from '@/data/stickers'
import { weekKeys } from '@/utils/time'
import { useUserStore } from '@/stores/user'
import { usePetStore } from '@/stores/pet'
import { useCheckinStore } from '@/stores/checkin'

const user = useUserStore()
const petStore = usePetStore()
const checkin = useCheckinStore()
const pet = computed(() => petStore.view(user.activePet))
const def = computed(() => speciesOf(user.activePet))

function unlocked(i: number) { return pet.value.exp >= levelMinutes[i] }
function levelHint(i: number) {
  const m = levelMinutes[i]
  if (m < 60) return `${m} 分钟解锁`
  if (m < 1440) return `${m / 60} 小时解锁`
  return `${m / 1440} 天解锁`
}

const stickers = computed(() => {
  const keys = weekKeys()
  const thisWeek = checkin.records.filter((r) => keys.includes(r.date))
  return stickerDefs.map((s) => ({
    label: s.label,
    emoji: s.emoji,
    got: stickerGot(s, thisWeek),
  }))
})

function goStickers() { uni.navigateTo({ url: '/pages/mine/stickers' }) }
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
  .wallet { width: 60px; text-align: right; font-size: $fs-base; color: $mint-d; font-weight: $fw-bold; }
}
.colhead { margin-top: 12px; }
.colhead .en { display: block; font-size: $fs-xs - 1px; color: $violet; letter-spacing: 2px; font-weight: $fw-heavy; }
.colhead .title { display: block; font-size: $fs-3xl; font-weight: $fw-black; margin-top: 2px; }
.colhead .desc { display: block; font-size: $fs-sm; color: $ink2; margin-top: 4px; }

.colgrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 14px; }
.pc {
  background: #fff;
  border-radius: 14px;
  padding: 8px 4px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(43, 45, 66, .06);
  border: 2px solid transparent;
  &.on { border-color: $coral; }
  &.lock { filter: grayscale(1); opacity: .35; }
  .b { display: block; font-size: $fs-sm; font-weight: $fw-heavy; margin-top: 1px; }
  .sub { display: block; font-size: $fs-xs - 1px; color: $ink2; }
  .cur {
    display: inline-block;
    background: $coral;
    color: #fff;
    font-size: $fs-xs - 1px;
    font-weight: $fw-heavy;
    padding: 1px 6px;
    border-radius: $r-pill;
    margin-top: 2px;
  }
}

.sticker-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-top: 20px;
  .en { display: block; font-size: $fs-xs - 1px; color: $blue; letter-spacing: 2px; font-weight: $fw-heavy; }
  .b { display: block; font-size: $fs-2xl; font-weight: $fw-black; }
  .more { font-size: $fs-sm; color: $blue; font-weight: $fw-bold; }
}
.stkgrid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 9px; margin-top: 10px; }
.stk {
  aspect-ratio: 1;
  border-radius: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #eef1f7;
  &.got { background: $soft-lemon; box-shadow: 0 4px 10px rgba(255, 224, 102, .3); }
  .s { font-size: 22px; font-weight: $fw-black; }
  .small { font-size: $fs-xs - 1px; color: $ink2; margin-top: 2px; }
}
</style>
