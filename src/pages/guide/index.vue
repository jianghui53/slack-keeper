<template>
  <view class="page guide">
    <AppStatusBar />
    <view class="body">
      <view class="logo">研</view>
      <text class="en">SLACK LAB · 初次见面</text>
      <view class="title">欢迎来到<br>摸鱼研究所</view>
      <text class="desc">先选一只研究伙伴，再开始你的观察记录。</text>

      <view class="pets">
        <view
          v-for="b in starterBreeds"
          :key="b.id"
          class="pet-card"
          :class="{ on: selected === b.id }"
          @click="selected = b.id"
        >
          <PetAvatar :breed="b.id" :size="110" />
          <text class="pet-name">{{ b.name }}</text>
          <text class="pet-tag">{{ b.desc }}</text>
          <view v-if="selected === b.id" class="check">✓</view>
        </view>
      </view>

      <view class="nick-row">
        <text class="nick-label">研究员昵称</text>
        <input v-model="nickname" class="nick-input" placeholder="给自己起个名字" maxlength="12" />
      </view>

      <view class="start" @click="start">建立观察档案 →</view>
      <text class="foot">数据只保存在本机，不上传、不读 GPS。</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AppStatusBar from '@/components/AppStatusBar.vue'
import PetAvatar from '@/components/PetAvatar.vue'
import { breeds, STARTER_BREED } from '@/data/pets'
import { useUserStore } from '@/stores/user'

const user = useUserStore()
// 引导页只展示免费、非隐藏的初始品种。
const starterBreeds = breeds.filter((b) => b.unlockType === 'free' && !b.hidden)
const selected = ref<string>(starterBreeds[0]?.id ?? STARTER_BREED)
const nickname = ref('')

function start() {
  user.create(nickname.value.trim(), selected.value)
  uni.reLaunch({ url: '/pages/today/index' })
}
</script>

<style scoped lang="scss">
@use "@/design/tokens.scss" as *;

.guide { min-height: 100vh; }

.body {
  padding: 24px $sp-5 40px;
  text-align: center;

  .logo {
    width: 56px;
    height: 56px;
    line-height: 56px;
    margin: 0 auto 10px;
    border-radius: 16px;
    background: $blue;
    color: #fff;
    font-size: 28px;
    font-weight: $fw-black;
    transform: rotate(-5deg);
    box-shadow: 0 6px 14px rgba(74, 92, 255, .3);
  }
  .en { display: block; font-size: $fs-sm; letter-spacing: 2px; color: $ink2; font-weight: $fw-bold; }
  .title { font-size: 34px; font-weight: $fw-black; line-height: 1.2; margin-top: 8px; }
  .desc { display: block; font-size: $fs-md; color: $ink2; margin-top: 8px; }

  .pets {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-top: 24px;

    .pet-card {
      flex: 0 0 168px;
      background: #fff;
      border-radius: $r-lg;
      box-shadow: $shadow-card;
      border: 2px solid transparent;
      padding: 12px 6px;
      position: relative;
      &.on { border-color: $coral; }

      .pet-name { display: block; font-size: $fs-lg; font-weight: $fw-black; margin-top: 4px; }
      .pet-tag { display: block; font-size: $fs-xs; color: $ink2; margin-top: 2px; }
      .check {
        position: absolute;
        top: 8px;
        right: 8px;
        width: 20px;
        height: 20px;
        line-height: 20px;
        border-radius: 50%;
        background: $coral;
        color: #fff;
        font-size: $fs-sm;
        font-weight: $fw-black;
      }
    }
  }

  .nick-row {
    margin-top: 24px;
    background: #fff;
    border-radius: $r-md;
    padding: 12px $sp-4;
    display: flex;
    align-items: center;
    box-shadow: $shadow-card;

    .nick-label { font-size: $fs-base; color: $ink2; white-space: nowrap; }
    .nick-input { flex: 1; margin-left: 12px; font-size: $fs-base; text-align: right; }
  }

  .start {
    margin-top: 24px;
    background: $coral;
    color: #fff;
    border-radius: $r-lg;
    padding: $sp-4;
    font-size: $fs-lg;
    font-weight: $fw-black;
    letter-spacing: 1px;
    box-shadow: $shadow-btn;
  }

  .foot { display: block; font-size: $fs-sm; color: $ink2; margin-top: 18px; }
}
</style>
