<template>
  <view class="game">
    <view class="game-bar">
      <text class="score">剩余雷 {{ MINES - flags }}</text>
      <text class="restart" @click="reset">重开</text>
    </view>

    <view class="board">
      <view v-for="y in H" :key="y" class="row">
        <view
          v-for="x in W"
          :key="x"
          class="cell"
          :class="cellClass(grid[(y - 1) * W + x - 1])"
          @click="reveal((y - 1) * W + x - 1)"
          @longpress="toggleFlag((y - 1) * W + x - 1)"
        >
          <text v-if="grid[(y - 1) * W + x - 1].flagged" class="txt flag">⚑</text>
          <text v-else-if="grid[(y - 1) * W + x - 1].revealed && grid[(y - 1) * W + x - 1].mine" class="txt">💣</text>
          <text
            v-else-if="grid[(y - 1) * W + x - 1].revealed && grid[(y - 1) * W + x - 1].count > 0"
            class="txt"
            :class="'n' + grid[(y - 1) * W + x - 1].count"
          >{{ grid[(y - 1) * W + x - 1].count }}</text>
        </view>
      </view>
    </view>

    <text class="tip">点开格子，长按插旗 · 揭开全部安全格通关</text>
  </view>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'

type Cell = { mine: boolean; count: number; revealed: boolean; flagged: boolean }
const emit = defineEmits<{ finish: [success: boolean] }>()

const W = 9
const H = 9
const MINES = 10
const grid = ref<Cell[]>([])
const flags = ref(0)
const status = ref<'playing' | 'won' | 'lost'>('playing')

function index(x: number, y: number) { return y * W + x }
function neighbors(i: number): number[] {
  const x = i % W
  const y = Math.floor(i / W)
  const list: number[] = []
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      if (dx === 0 && dy === 0) continue
      const nx = x + dx
      const ny = y + dy
      if (nx >= 0 && nx < W && ny >= 0 && ny < H) list.push(index(nx, ny))
    }
  }
  return list
}

function reset() {
  const cells: Cell[] = Array.from({ length: W * H }, () => ({
    mine: false, count: 0, revealed: false, flagged: false,
  }))
  let placed = 0
  while (placed < MINES) {
    const i = Math.floor(Math.random() * cells.length)
    if (!cells[i].mine) { cells[i].mine = true; placed += 1 }
  }
  cells.forEach((cell, i) => {
    if (!cell.mine) cell.count = neighbors(i).filter((n) => cells[n].mine).length
  })
  grid.value = cells
  flags.value = 0
  status.value = 'playing'
}

function cellClass(cell: Cell) {
  return cell.revealed ? 'cell open' : 'cell closed'
}

function reveal(i: number) {
  if (status.value !== 'playing') return
  const cell = grid.value[i]
  if (!cell || cell.revealed || cell.flagged) return

  if (cell.mine) {
    status.value = 'lost'
    grid.value.forEach((c) => { if (c.mine) c.revealed = true })
    emit('finish', false)
    return
  }

  const stack = [i]
  while (stack.length) {
    const cur = stack.pop() as number
    const c = grid.value[cur]
    if (c.revealed || c.flagged || c.mine) continue
    c.revealed = true
    if (c.count === 0) {
      neighbors(cur).forEach((n) => {
        if (!grid.value[n].revealed) stack.push(n)
      })
    }
  }

  if (grid.value.filter((c) => !c.mine && c.revealed).length === W * H - MINES) {
    status.value = 'won'
    emit('finish', true)
  }
}

function toggleFlag(i: number) {
  if (status.value !== 'playing') return
  const cell = grid.value[i]
  if (!cell || cell.revealed) return
  cell.flagged = !cell.flagged
  flags.value = grid.value.filter((c) => c.flagged).length
}

onMounted(reset)
</script>

<style scoped lang="scss">
@use "@/design/tokens.scss" as *;

.game { display: flex; flex-direction: column; align-items: center; }
.game-bar { width: 100%; display: flex; justify-content: space-between; padding: 0 $sp-5; margin-bottom: 10px; }
.score { font-size: $fs-md; font-weight: $fw-black; }
.restart { font-size: $fs-base; color: $blue; font-weight: $fw-bold; }

.board {
  background: #eef2f8;
  border-radius: $r-md;
  padding: 7px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.row { display: flex; gap: 2px; }
.cell {
  width: 30px;
  height: 30px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  &.closed { background: #fff; box-shadow: inset 0 -2px 0 #d8dfeb; }
  &.open { background: #dfe6f1; }
  .txt { font-size: $fs-base; font-weight: $fw-black; }
  .flag { color: $coral-d; }
  .n1 { color: $blue; }
  .n2 { color: $mint-d; }
  .n3 { color: $coral-d; }
  .n4 { color: $violet; }
  .n5 { color: #c98a3a; }
  .n6, .n7, .n8 { color: $ink; }
}
.tip { font-size: $fs-sm; color: $ink2; margin-top: 12px; text-align: center; }
</style>
