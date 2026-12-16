<template>
  <view class="page">
    <AppStatusBar />
    <view class="scroll-area">
      <view class="minehead">
        <text class="watermark">MINE</text>
        <text class="en">RESEARCHER / PROFILE</text>
        <view class="title">我的</view>
        <text class="desc">研究员，你的观察记录都在这儿。</text>
      </view>

      <view class="profile-card card">
        <view class="avatar">
          <PetAvatar :breed="user.activePet" :size="56" />
        </view>
        <view class="info">
          <text class="nick">{{ user.profile?.nickname || '研究员' }}</text>
          <text class="sub">累计 {{ coin.totalEarned }} 猫币 · LV.{{ pet.level }}</text>
        </view>
        <text class="badge">实验中</text>
      </view>

      <view class="entry-list">
        <view v-for="entry in entries" :key="entry.key" class="entry" @click="go(entry.url)">
          <view class="e-icon" :style="{ background: entry.bg }">
            <AppIcon :svg="entry.svg" :size="22" />
          </view>
          <view class="e-text">
            <text class="e-title">{{ entry.title }}</text>
            <text class="e-sub">{{ entry.desc }}</text>
          </view>
          <text class="arrow">→</text>
        </view>
      </view>

      <view class="tip">续命一口，也是正经实验。</view>
    </view>
    <AppTabBar :current="4" />
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import AppStatusBar from '@/components/AppStatusBar.vue'
import AppTabBar from '@/components/AppTabBar.vue'
import AppIcon from '@/components/AppIcon.vue'
import PetAvatar from '@/components/PetAvatar.vue'
import { useUserStore } from '@/stores/user'
import { useCoinStore } from '@/stores/coin'
import { usePetStore } from '@/stores/pet'

const user = useUserStore()
const coin = useCoinStore()
const petStore = usePetStore()
const pet = computed(() => petStore.view(user.activePet))

function line(color: string, body: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`
}

const entries = [
  {
    key: 'pets', title: '伙伴图鉴', desc: '解锁猫咪 · 切换陪伴',
    url: '/pages/pet/collection', bg: '#E8FAF7',
    svg: line('#2BB3A5', '<circle cx="12" cy="12" r="8"/><circle cx="9" cy="11" r="1"/><circle cx="15" cy="11" r="1"/><path d="M9 15 q3 2 6 0"/>'),
  },
  {
    key: 'collection', title: '样本档案', desc: '成长阶段 · 周贴纸',
    url: '/pages/mine/collection', bg: '#F1EBFF',
    svg: line('#9B7BFF', '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M8 10h8M8 14h5"/>'),
  },
  {
    key: 'stickers', title: '贴纸墙', desc: '本周收集的摸鱼贴纸',
    url: '/pages/mine/stickers', bg: '#EDF0FF',
    svg: line('#4A5CFF', '<path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z"/>'),
  },
  {
    key: 'report', title: '观察报告', desc: '今日时长 · 本周趋势',
    url: '/pages/mine/report', bg: '#FFF0EE',
    svg: line('#FF6B6B', '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  },
  {
    key: 'settings', title: '设置', desc: '伙伴切换 · 隐私 · 清空数据',
    url: '/pages/mine/settings', bg: '#E8FAF7',
    svg: line('#2BB3A5', '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>'),
  },
]

function go(url: string) {
  uni.navigateTo({ url })
}
</script>

<style scoped lang="scss">
@use "@/design/tokens.scss" as *;

.minehead {
  position: relative;
  margin-top: 12px;

  .watermark { top: 0; right: -8px; font-size: 54px; color: rgba(155, 123, 255, .08); }
  .en { display: block; font-size: $fs-xs - 1px; color: $violet; letter-spacing: 2px; font-weight: $fw-heavy; position: relative; z-index: 2; }
  .title { display: block; font-size: $fs-3xl; font-weight: $fw-black; margin-top: 2px; position: relative; z-index: 2; }
  .desc { display: block; font-size: $fs-base; color: $ink2; margin-top: 4px; position: relative; z-index: 2; }
}

.profile-card {
  margin-top: 18px;
  padding: $sp-4;
  display: flex;
  align-items: center;
  gap: 12px;

  .avatar {
    width: 56px;
    height: 56px;
    border-radius: $r-md;
    background: $soft-mint;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .info { flex: 1; }
  .info .nick { display: block; font-size: $fs-lg; font-weight: $fw-black; }
  .info .sub { display: block; font-size: $fs-sm; color: $ink2; margin-top: 2px; }
  .badge {
    background: $soft-coral;
    color: $coral-d;
    font-size: $fs-sm;
    font-weight: $fw-bold;
    padding: 5px 10px;
    border-radius: $r-pill;
  }
}

.entry-list {
  margin-top: 18px;
  background: #fff;
  border-radius: $r-xl;
  box-shadow: $shadow-card;
  overflow: hidden;

  .entry {
    display: flex;
    align-items: center;
    padding: 14px $sp-4;
    border-bottom: 1px solid $line;
    &:last-child { border-bottom: none; }

    .e-icon {
      width: 38px;
      height: 38px;
      border-radius: $r-md;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 12px;
    }
    .e-text { flex: 1; }
    .e-title { display: block; font-size: $fs-md; font-weight: $fw-heavy; }
    .e-sub { display: block; font-size: $fs-sm; color: $ink2; margin-top: 2px; }
    .arrow { font-size: $fs-lg; color: $ink2; }
  }
}

.tip {
  text-align: center;
  font-size: $fs-sm;
  color: $ink2;
  margin-top: 24px;
}
</style>
