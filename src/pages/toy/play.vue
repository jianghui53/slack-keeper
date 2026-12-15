<template>
  <view class="page">
    <AppStatusBar />
    <view class="head">
      <text class="back" @click="back">←</text>
      <text class="title">{{ toy?.name || '小游戏' }}</text>
      <text class="wallet">🐾 {{ coin.balance }}</text>
    </view>

    <view v-if="!toy" class="empty">
      <text>没找到这款游戏</text>
      <text class="empty-sub" @click="back">点这里返回</text>
    </view>

    <view v-else-if="!toy.available" class="placeholder">
      <text class="ph-emoji">🚧</text>
      <text class="ph-title">{{ toy.name }} 即将开放</text>
      <text class="ph-sub">MVP 先玩贪吃蛇 / 推箱子 / 扫雷三款</text>
    </view>

    <view v-else class="game-wrap">
      <SnakeGame v-if="toy.engine === 'snake'" @finish="onFinish" />
      <SokobanGame v-else-if="toy.engine === 'sokoban'" @finish="onFinish" />
      <MinesweeperGame v-else-if="toy.engine === 'minesweeper'" @finish="onFinish" />
      <SolitaireGame v-else-if="toy.engine === 'solitaire'" @finish="onFinish" />
      <TetrisGame v-else-if="toy.engine === 'tetris'" @finish="onFinish" />
      <MahjongGame v-else-if="toy.engine === 'mahjong'" @finish="onFinish" />
      <view v-else class="placeholder">
        <text class="ph-title">即将开放</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import type { ToyItem } from '@/types'
import AppStatusBar from '@/components/AppStatusBar.vue'
import SnakeGame from '@/components/games/SnakeGame.vue'
import SokobanGame from '@/components/games/SokobanGame.vue'
import MinesweeperGame from '@/components/games/MinesweeperGame.vue'
import SolitaireGame from '@/components/games/SolitaireGame.vue'
import TetrisGame from '@/components/games/TetrisGame.vue'
import MahjongGame from '@/components/games/MahjongGame.vue'
import { toyMap } from '@/data/toys'
import { useCoinStore } from '@/stores/coin'
import { useCheckinStore } from '@/stores/checkin'
import { TOY_DAILY_CAP } from '@/utils/coin'

const coin = useCoinStore()
const checkin = useCheckinStore()
const toy = ref<ToyItem | null>(null)

onLoad((options) => {
  const found = toyMap[options?.id ?? '']
  if (found) toy.value = found
})

// 通关或结束一局都算完成，发 5 币（玩具箱每日封顶 30）
function onFinish(success: boolean) {
  const current = toy.value
  if (!current) return
  const used = checkin.todayToyEarned()
  const actual = coin.earn(current.coin, TOY_DAILY_CAP, used)
  checkin.add({
    itemId: current.id,
    kind: 'toy',
    coinEarned: actual,
    verifyType: 'light',
  })
  uni.showModal({
    title: success ? '通关成功！' : '本局结束',
    content: actual > 0
      ? `+${actual} 猫币，继续摸鱼吧 🐾`
      : '今日玩具箱猫币已满，明天再来',
    showCancel: false,
  })
}

function back() {
  uni.navigateBack()
}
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

.game-wrap { margin-top: 8px; }

.placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100px $sp-5;
  .ph-emoji { font-size: 56px; }
  .ph-title { font-size: $fs-xl; font-weight: $fw-black; margin-top: 12px; }
  .ph-sub { font-size: $fs-base; color: $ink2; margin-top: 6px; }
}
</style>
