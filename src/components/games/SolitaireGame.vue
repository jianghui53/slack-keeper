<template>
  <view class="game">
    <view class="game-bar">
      <text class="score">已收 {{ collected }} / {{ TOTAL }}</text>
      <text class="restart" @click="reset">重开</text>
    </view>

    <!-- 基础堆：四个花色，按顺序收牌 -->
    <view class="foundations">
      <view v-for="f in foundations" :key="f.suit" class="foundation">
        <text class="f-suit" :class="f.color">{{ f.suit }}</text>
        <text class="f-top">{{ f.count > 0 ? rankLabel(f.count) : '—' }}</text>
      </view>
    </view>

    <!-- 牌面区：每个花色一行，按点数 1-5 -->
    <view class="rows">
      <view v-for="(row, ri) in rows" :key="ri" class="row">
        <text class="row-suit" :class="row.color">{{ row.suit }}</text>
        <view class="row-cards">
          <view
            v-for="card in row.cards"
            :key="card.id"
            class="card"
            :class="[card.color, { got: card.collected, next: isNext(card) }]"
            @click="collect(card)"
          >
            <text class="card-rank">{{ card.collected ? '✓' : rankLabel(card.rank) }}</text>
            <text class="card-suit">{{ card.suit }}</text>
          </view>
        </view>
      </view>
    </view>

    <text class="tip">按 A → 5 的顺序，把同花色牌收进上方 · 全部收完通关</text>
  </view>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'

type Card = { id: string; suit: string; color: string; rank: number; collected: boolean }
type Foundation = { suit: string; color: string; count: number }

const emit = defineEmits<{ finish: [success: boolean] }>()

const SUITS = [
  { suit: '♠', color: 'black' },
  { suit: '♥', color: 'red' },
  { suit: '♣', color: 'black' },
  { suit: '♦', color: 'red' },
]
const RANKS = 5
const TOTAL = SUITS.length * RANKS

const foundations = ref<Foundation[]>([])
const rows = ref<{ suit: string; color: string; cards: Card[] }[]>([])
const collected = ref(0)
let ended = false

function rankLabel(rank: number) {
  return rank === 1 ? 'A' : String(rank)
}

function isNext(card: Card) {
  if (card.collected) return false
  const f = foundations.value.find((x) => x.suit === card.suit)
  return !!f && card.rank === f.count + 1
}

function collect(card: Card) {
  if (ended || card.collected) return
  const f = foundations.value.find((x) => x.suit === card.suit)
  if (!f || card.rank !== f.count + 1) {
    uni.showToast({ title: '要按 A → 5 的顺序收哦', icon: 'none' })
    return
  }
  card.collected = true
  f.count += 1
  collected.value += 1
  if (collected.value === TOTAL) {
    ended = true
    emit('finish', true)
  }
}

function reset() {
  ended = false
  collected.value = 0
  foundations.value = SUITS.map((s) => ({ suit: s.suit, color: s.color, count: 0 }))
  rows.value = SUITS.map((s, ri) => ({
    suit: s.suit,
    color: s.color,
    cards: Array.from({ length: RANKS }, (_, i) => ({
      id: `${ri}-${i}`,
      suit: s.suit,
      color: s.color,
      rank: i + 1,
      collected: false,
    })),
  }))
}

onMounted(reset)
</script>

<style scoped lang="scss">
@use "@/design/tokens.scss" as *;

.game { display: flex; flex-direction: column; align-items: center; }
.game-bar { width: 100%; display: flex; justify-content: space-between; padding: 0 $sp-5; margin-bottom: 12px; }
.score { font-size: $fs-md; font-weight: $fw-black; }
.restart { font-size: $fs-base; color: $blue; font-weight: $fw-bold; }

.foundations { display: flex; gap: 10px; margin-bottom: 14px; }
.foundation {
  width: 58px;
  height: 52px;
  border: 1px dashed $line;
  border-radius: $r-sm;
  background: #f7f9fc;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  .f-suit { font-size: $fs-lg; font-weight: $fw-black; line-height: 1.1; }
  .f-top { font-size: $fs-sm; color: $ink2; font-weight: $fw-bold; }
}

.rows { display: flex; flex-direction: column; gap: 8px; }
.row { display: flex; align-items: center; }
.row-suit { width: 24px; font-size: $fs-lg; font-weight: $fw-black; text-align: center; }
.row-cards { display: flex; gap: 6px; }
.card {
  width: 44px;
  height: 62px;
  border-radius: $r-sm;
  background: #fff;
  border: 1px solid $line;
  box-shadow: 0 2px 5px rgba(43, 45, 66, .08);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: opacity $dur-fast, transform $dur-fast;
  &.red .card-rank, &.red .card-suit { color: $coral-d; }
  &.black .card-rank, &.black .card-suit { color: $ink; }
  .card-rank { font-size: $fs-xl; font-weight: $fw-black; line-height: 1.2; }
  .card-suit { font-size: $fs-md; font-weight: $fw-bold; line-height: 1.2; }
  &.next { border-color: $mint; box-shadow: 0 0 0 2px rgba(63, 207, 192, .35); }
  &.got { opacity: .28; background: $soft-mint; border-color: $mint; transform: scale(.92); }
}
.tip { font-size: $fs-sm; color: $ink2; margin-top: 14px; text-align: center; }
</style>
