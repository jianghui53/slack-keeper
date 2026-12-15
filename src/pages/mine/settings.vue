<template>
  <view class="page">
    <AppStatusBar />
    <view class="head">
      <text class="back" @click="back">←</text>
      <text class="title">设置</text>
      <text class="wallet"></text>
    </view>
    <view class="scroll-area">
      <view class="group">
        <view class="group-title">研究伙伴</view>
        <view v-for="id in user.visibleOwnedPets" :key="id" class="row" @click="switchPet(id)">
          <text class="label">🐾 {{ breedName(id) }}</text>
          <text v-if="user.activePet === id" class="checked">✓ 当前</text>
          <text v-else class="arrow">→</text>
        </view>
        <view class="row" @click="goShop">
          <text class="label">解锁更多伙伴</text>
          <text class="arrow">→</text>
        </view>
      </view>

      <view class="group">
        <view class="group-title">隐私说明</view>
        <view class="privacy">
          所有观察记录、猫币与宠物状态都保存在你的设备本地，不上传服务器、不读取 GPS、不发送推送。清除小程序数据即彻底删除，无账号体系。
        </view>
      </view>

      <view class="group">
        <view class="row danger" @click="clearData">
          <text class="label">清空本地数据</text>
          <text class="arrow">→</text>
        </view>
      </view>

      <view class="version">摸鱼研究所 SLACK LAB · MVP 0.1.0</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import AppStatusBar from '@/components/AppStatusBar.vue'
import { storage } from '@/services/storage'
import { getBreed } from '@/data/pets'
import { useUserStore } from '@/stores/user'
import { useCoinStore } from '@/stores/coin'
import { useCheckinStore } from '@/stores/checkin'
import { usePetStore } from '@/stores/pet'
import { useDecorStore } from '@/stores/decor'

const user = useUserStore()
const coin = useCoinStore()
const checkin = useCheckinStore()
const petStore = usePetStore()
const decor = useDecorStore()

function breedName(id: string) {
  return getBreed(id).name
}

function switchPet(id: string) {
  if (user.activePet === id) return
  user.setActive(id)
  uni.showToast({ title: `已切换到${breedName(id)}`, icon: 'none' })
}

function goShop() {
  uni.navigateTo({ url: '/pages/pet/collection' })
}

function clearData() {
  uni.showModal({
    title: '清空本地数据',
    content: '所有观察记录、猫币和宠物状态都会被删除，且不可恢复。确定继续吗？',
    confirmText: '确认清空',
    confirmColor: '#E85050',
    success: (res) => {
      if (!res.confirm) return
      // 先清存储，再重置内存中的各 store，避免旧状态被重新写回存储。
      storage.clearAll()
      user.reset()
      coin.reset()
      checkin.clear()
      petStore.reset()
      decor.reset()
      uni.reLaunch({ url: '/pages/guide/index' })
    },
  })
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
  .wallet { width: 60px; }
}

.group {
  margin-top: 16px;
  background: #fff;
  border-radius: $r-lg;
  box-shadow: $shadow-card;
  overflow: hidden;

  .group-title {
    padding: 12px $sp-4 6px;
    font-size: $fs-sm;
    color: $ink2;
    font-weight: $fw-bold;
  }
  .row {
    display: flex;
    align-items: center;
    padding: 14px $sp-4;
    border-bottom: 1px solid $line;
    &:last-child { border-bottom: none; }
    .label { flex: 1; font-size: $fs-md; }
    .checked { font-size: $fs-base; color: $mint-d; font-weight: $fw-bold; }
    .arrow { font-size: $fs-lg; color: $ink2; }
    &.danger .label { color: $coral-d; font-weight: $fw-bold; }
  }
  .privacy {
    padding: 6px $sp-4 16px;
    font-size: $fs-base;
    color: $ink2;
    line-height: 1.7;
  }
}

.version {
  text-align: center;
  font-size: $fs-sm;
  color: $ink2;
  margin-top: 32px;
}
</style>
