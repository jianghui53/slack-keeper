<template>
  <view class="game">
    <view class="game-bar">
      <text class="score">剩余 {{ tiles.length }} 张</text>
      <text class="restart" @click="reset">重开</text>
    </view>

    <view class="board">
      <view
        v-for="tile in tiles"
        :key="tile.id"
        class="tile"
        @click="pick(tile)"
      >
        <text class="emoji">{{ tile.emoji }}</text>
      </view>
    </view>

    <view class="slot-area">
      <view class="slot">
        <view v-for="n in SLOT_MAX" :key="n" class="slot-cell">
          <text v-if="slot[n - 1]" class="emoji">{{ slot[n - 1].emoji }}</text>
        </view>
      </view>
      <text class="slot-label">牌槽 {{ slot.length }} / {{ SLOT_MAX }} · 凑齐 3 张自动消除</text>
    </view>

    <text class="tip">点牌进槽，同种凑 3 张消除 · 清空牌堆通关，槽满 7 张失败</text>
  </view>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'

type Tile = { id: string; emoji: string; kind: number }

const emit = defineEmits<{ finish: [success: boolean] }>()

const KINDS = ['🍓', '🍋', '🍇', '🥝', '🍒', '🔔']
const PER_KIND = 3
const SLOT_MAX = 7

const tiles = ref<Tile[]>([])
const slot = ref<Tile[]>([])
let ended = false

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function pick(tile: Tile) {
  if (ended) return
  const i = tiles.value.findIndex((t) => t.id === tile.id)
  if (i < 0) return
  tiles.value.splice(i, 1)
  slot.value.push(tile)

  // 同种凑 3 张消除
  const counts: Record<number, number> = {}
  slot.value.forEach((t) => { counts[t.kind] = (counts[t.kind] || 0) + 1 })
  const matched = Object.keys(counts).find((k) => counts[Number(k)] >= PER_KIND)
  if (matched !== undefined) {
    let removed = 0
    slot.value = slot.value.filter((t) => {
      if (t.kind === Number(matched) && removed < PER_KIND) { removed += 1; return false }
      return true
    })
  }

  if (tiles.value.length === 0) return end(slot.value.length === 0)
  if (slot.value.length >= SLOT_MAX) return end(false)
}

function end(success: boolean) {
  if (ended) return
  ended = true
  emit('finish', success)
}

function reset() {
  ended = false
  slot.value = []
  const pool: Tile[] = []
  KINDS.forEach((emoji, kind) => {
    for (let i = 0; i < PER_KIND; i++) pool.push({ id: `${kind}-${i}`, emoji, kind })
  })
  tiles.value = shuffle(pool)
}

onMounted(reset)
</script>

<style scoped lang="scss">
@use "@/design/tokens.scss" as *;

.game { display: flex; flex-direction: column; align-items: center; }
.game-bar { width: 100%; display: flex; justify-content: space-between; padding: 0 $sp-5; margin-bottom: 12px; }
.score { font-size: $fs-md; font-weight: $fw-black; }
.restart { font-size: $fs-base; color: $blue; font-weight: $fw-bold; }

.board {
  width: 288px;
  min-height: 180px;
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 8px;
  padding: 10px;
  background: #eef2f8;
  border-radius: $r-md;
  align-content: start;
}
.tile {
  height: 38px;
  background: #fff;
  border-radius: $r-sm;
  box-shadow: 0 3px 0 #d8dfeb, 0 5px 8px rgba(43, 45, 66, .1);
  display: flex;
  align-items: center;
  justify-content: center;
  .emoji { font-size: 26px; }
}

.slot-area { margin-top: 18px; display: flex; flex-direction: column; align-items: center; }
.slot {
  display: flex;
  gap: 5px;
  padding: 8px;
  background: rgba(155, 123, 255, .1);
  border-radius: $r-md;
}
.slot-cell {
  width: 34px;
  height: 38px;
  background: #fff;
  border: 1px dashed $line;
  border-radius: $r-sm;
  display: flex;
  align-items: center;
  justify-content: center;
  .emoji { font-size: 20px; }
}
.slot-label { font-size: $fs-sm; color: $ink2; margin-top: 8px; }
.tip { font-size: $fs-sm; color: $ink2; margin-top: 10px; text-align: center; }
</style>
