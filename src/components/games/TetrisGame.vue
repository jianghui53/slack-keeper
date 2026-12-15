<template>
  <view class="game">
    <view class="game-bar">
      <text class="score">消行 {{ cleared }} / {{ TARGET }}</text>
      <text class="restart" @click="reset">重开</text>
    </view>

    <view class="board">
      <view v-for="(row, y) in displayGrid" :key="y" class="row">
        <view
          v-for="(v, x) in row"
          :key="x"
          class="cell"
          :class="'c' + v"
        ></view>
      </view>
    </view>

    <view class="dpad">
      <view class="drow">
        <view class="key" @click="move(-1)">←</view>
        <view class="key" @click="rotate">⟳</view>
        <view class="key" @click="move(1)">→</view>
      </view>
      <view class="drow">
        <view class="key wide" @click="drop">↓ 落下</view>
      </view>
    </view>

    <text class="tip">左右移动 · 旋转 · 落下 · 消满 {{ TARGET }} 行通关</text>
  </view>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'

const emit = defineEmits<{ finish: [success: boolean] }>()

const W = 10
const H = 16
const TARGET = 3

const SHAPES: number[][][] = [
  [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]],
  [[1, 1], [1, 1]],
  [[0, 1, 0], [1, 1, 1], [0, 0, 0]],
  [[0, 1, 1], [1, 1, 0], [0, 0, 0]],
  [[1, 1, 0], [0, 1, 1], [0, 0, 0]],
  [[1, 0, 0], [1, 1, 1], [0, 0, 0]],
  [[0, 0, 1], [1, 1, 1], [0, 0, 0]],
]

const board = ref<number[][]>([])
const piece = ref<{ shape: number[][]; color: number; x: number; y: number } | null>(null)
const cleared = ref(0)
let ended = false
let timer: ReturnType<typeof setInterval> | undefined

const displayGrid = computed(() => {
  const g = board.value.map((row) => row.slice())
  const p = piece.value
  if (p) {
    p.shape.forEach((row, dy) => {
      row.forEach((v, dx) => {
        const ny = p.y + dy
        const nx = p.x + dx
        if (v && ny >= 0 && ny < H && nx >= 0 && nx < W) g[ny][nx] = p.color
      })
    })
  }
  return g
})

function emptyBoard(): number[][] {
  return Array.from({ length: H }, () => Array.from({ length: W }, () => 0))
}

function collides(shape: number[][], px: number, py: number) {
  for (let dy = 0; dy < shape.length; dy++) {
    for (let dx = 0; dx < shape[dy].length; dx++) {
      if (!shape[dy][dx]) continue
      const nx = px + dx
      const ny = py + dy
      if (nx < 0 || nx >= W || ny >= H) return true
      if (ny >= 0 && board.value[ny][nx]) return true
    }
  }
  return false
}

function spawn() {
  const idx = Math.floor(Math.random() * SHAPES.length)
  const shape = SHAPES[idx].map((row) => row.slice())
  const color = idx + 1
  const x = Math.floor((W - shape[0].length) / 2)
  const y = 0
  if (collides(shape, x, y)) return end(false)
  piece.value = { shape, color, x, y }
}

function rotateMatrix(m: number[][]): number[][] {
  const n = m.length
  const out: number[][] = Array.from({ length: n }, () => Array.from({ length: n }, () => 0))
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) out[x][n - 1 - y] = m[y][x]
  }
  return out
}

function move(dx: number) {
  if (ended || !piece.value) return
  const p = piece.value
  if (!collides(p.shape, p.x + dx, p.y)) p.x += dx
}

function rotate() {
  if (ended || !piece.value) return
  const p = piece.value
  const next = rotateMatrix(p.shape)
  if (!collides(next, p.x, p.y)) p.shape = next
}

function drop() {
  if (ended || !piece.value) return
  const p = piece.value
  while (!collides(p.shape, p.x, p.y + 1)) p.y += 1
  lock()
}

function lock() {
  const p = piece.value
  if (!p) return
  p.shape.forEach((row, dy) => {
    row.forEach((v, dx) => {
      const ny = p.y + dy
      const nx = p.x + dx
      if (v && ny >= 0 && ny < H && nx >= 0 && nx < W) board.value[ny][nx] = p.color
    })
  })

  let lines = 0
  for (let y = H - 1; y >= 0; y--) {
    if (board.value[y].every((v) => v !== 0)) {
      board.value.splice(y, 1)
      board.value.unshift(Array.from({ length: W }, () => 0))
      lines += 1
      y += 1
    }
  }
  if (lines) cleared.value += lines
  if (cleared.value >= TARGET) return end(true)
  spawn()
}

function step() {
  if (ended || !piece.value) return
  const p = piece.value
  if (!collides(p.shape, p.x, p.y + 1)) p.y += 1
  else lock()
}

function end(success: boolean) {
  if (ended) return
  ended = true
  if (timer) clearInterval(timer)
  timer = undefined
  emit('finish', success)
}

function reset() {
  if (timer) clearInterval(timer)
  ended = false
  cleared.value = 0
  board.value = emptyBoard()
  piece.value = null
  spawn()
  timer = setInterval(step, 450)
}

onMounted(reset)
onUnmounted(() => { if (timer) clearInterval(timer) })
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
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  box-shadow: inset 0 2px 8px rgba(43, 45, 66, .08);
}
.row { display: flex; gap: 2px; }
.cell {
  width: 21px;
  height: 21px;
  border-radius: 3px;
  background: #fff;
  &.c1 { background: $mint; }
  &.c2 { background: $lemon; }
  &.c3 { background: $violet; }
  &.c4 { background: $coral; }
  &.c5 { background: $blue; }
  &.c6 { background: $mint-d; }
  &.c7 { background: $coral-d; }
}

.dpad { margin-top: 18px; width: 240px; }
.drow { display: flex; justify-content: center; gap: 10px; margin-bottom: 10px; }
.key {
  min-width: 68px;
  height: 46px;
  line-height: 46px;
  text-align: center;
  padding: 0 6px;
  background: #fff;
  border-radius: $r-md;
  box-shadow: 0 4px 10px rgba(43, 45, 66, .1);
  font-size: $fs-xl;
  font-weight: $fw-black;
  color: $ink;
  &.wide { min-width: 148px; font-size: $fs-md; }
}
.tip { font-size: $fs-sm; color: $ink2; margin-top: 10px; text-align: center; }
</style>
