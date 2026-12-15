<template>
  <view class="game">
    <view class="game-bar">
      <text class="score">步数 {{ moves }}</text>
      <text class="restart" @click="reset">重开</text>
    </view>

    <view class="board">
      <view v-for="y in H" :key="y" class="row">
        <view v-for="x in W" :key="x" class="cell" :class="cellClass(x - 1, y - 1)">
          <text v-if="isBox(x - 1, y - 1)" class="glyph">📦</text>
          <text v-else-if="isPlayer(x - 1, y - 1)" class="glyph">🐕</text>
          <text v-else-if="isGoal(x - 1, y - 1)" class="glyph goal-glyph">◎</text>
        </view>
      </view>
    </view>

    <view class="dpad">
      <view class="drow"><view class="key" @click="move(0, -1)">↑</view></view>
      <view class="drow">
        <view class="key" @click="move(-1, 0)">←</view>
        <view class="key" @click="move(0, 1)">↓</view>
        <view class="key" @click="move(1, 0)">→</view>
      </view>
    </view>
    <text class="tip">把箱子推到 ◎ 上，两步就能通关</text>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

type Cell = { x: number; y: number }
const emit = defineEmits<{ finish: [success: boolean] }>()

const LEVEL = [
  '########',
  '#      #',
  '#  *   #',
  '#      #',
  '#  $   #',
  '#  @   #',
  '########',
]
const H = LEVEL.length
const W = LEVEL[0].length
const walls: Cell[] = []
const goals: Cell[] = []
const boxes = ref<Cell[]>([])
const player = ref<Cell>({ x: 0, y: 0 })
const moves = ref(0)
const finished = ref(false)

function key(c: Cell) { return `${c.x},${c.y}` }

function loadLevel() {
  walls.length = 0
  goals.length = 0
  boxes.value = []
  LEVEL.forEach((row, y) => {
    row.split('').forEach((ch, x) => {
      const c = { x, y }
      if (ch === '#') walls.push(c)
      else if (ch === '*') goals.push(c)
      else if (ch === '$') boxes.value.push(c)
      else if (ch === '@') player.value = c
    })
  })
}
loadLevel()

function isWall(x: number, y: number) { return walls.some((c) => c.x === x && c.y === y) }
function isGoal(x: number, y: number) { return goals.some((c) => c.x === x && c.y === y) }
function isBox(x: number, y: number) { return boxes.value.some((c) => c.x === x && c.y === y) }
function isPlayer(x: number, y: number) { return player.value.x === x && player.value.y === y }

function cellClass(x: number, y: number) {
  if (isWall(x, y)) return 'cell wall'
  if (isGoal(x, y)) return 'cell goal'
  return 'cell floor'
}

function move(dx: number, dy: number) {
  if (finished.value) return
  const next = { x: player.value.x + dx, y: player.value.y + dy }
  if (isWall(next.x, next.y)) return

  if (isBox(next.x, next.y)) {
    const beyond = { x: next.x + dx, y: next.y + dy }
    if (isWall(beyond.x, beyond.y) || isBox(beyond.x, beyond.y)) return
    boxes.value = boxes.value.map((b) => (key(b) === key(next) ? beyond : b))
  }

  player.value = next
  moves.value += 1

  if (boxes.value.every((b) => goals.some((g) => key(g) === key(b)))) {
    finished.value = true
    emit('finish', true)
  }
}

function reset() {
  loadLevel()
  moves.value = 0
  finished.value = false
}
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
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.row { display: flex; gap: 2px; }
.cell {
  width: 32px;
  height: 32px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  &.wall { background: #8FA0B8; }
  &.floor { background: #fff; }
  &.goal { background: $soft-lemon; }
  .glyph { font-size: 17px; line-height: 1; }
  .goal-glyph { color: $coral-d; font-size: $fs-xl; font-weight: $fw-black; }
}

.dpad { margin-top: 18px; width: 170px; }
.drow { display: flex; justify-content: center; gap: 8px; margin-bottom: 8px; }
.key {
  width: 52px;
  height: 44px;
  line-height: 44px;
  text-align: center;
  background: #fff;
  border-radius: $r-md;
  box-shadow: 0 4px 10px rgba(43, 45, 66, .1);
  font-size: $fs-xl;
  font-weight: $fw-black;
  color: $ink;
}
.tip { font-size: $fs-sm; color: $ink2; margin-top: 12px; text-align: center; }
</style>
