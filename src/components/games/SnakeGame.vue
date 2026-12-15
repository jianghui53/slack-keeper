<template>
  <view class="game">
    <view class="game-bar">
      <text class="score">得分 {{ score }} / {{ TARGET }}</text>
      <text class="restart" @click="reset">重开</text>
    </view>

    <view
      class="board"
      @touchstart="onTouchStart"
      @touchend="onTouchEnd"
    >
      <view v-for="y in SIZE" :key="y" class="row">
        <view v-for="x in SIZE" :key="x" class="cell" :class="cellClass(x - 1, y - 1)"></view>
      </view>
    </view>

    <view class="dpad">
      <view class="drow"><view class="key" @click="setDir(0, -1)">↑</view></view>
      <view class="drow">
        <view class="key" @click="setDir(-1, 0)">←</view>
        <view class="key" @click="setDir(0, 1)">↓</view>
        <view class="key" @click="setDir(1, 0)">→</view>
      </view>
    </view>
    <text class="tip">方向键或滑动屏幕控制 · 吃到 {{ TARGET }} 颗豆子通关</text>
  </view>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

type Cell = { x: number; y: number }
const emit = defineEmits<{ finish: [success: boolean] }>()

const SIZE = 12
const TARGET = 5
const snake = ref<Cell[]>([{ x: 6, y: 6 }, { x: 5, y: 6 }, { x: 4, y: 6 }])
const food = ref<Cell>({ x: 9, y: 6 })
const dir = ref<Cell>({ x: 1, y: 0 })
const score = ref(0)
const gameOver = ref(false)
let timer: ReturnType<typeof setInterval> | undefined

function key(c: Cell) { return `${c.x},${c.y}` }

function spawnFood() {
  const free: Cell[] = []
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const c = { x, y }
      if (!snake.value.some((s) => key(s) === key(c))) free.push(c)
    }
  }
  food.value = free[Math.floor(Math.random() * free.length)] ?? { x: 0, y: 0 }
}

function cellClass(x: number, y: number) {
  const c = { x, y }
  if (key(c) === key(snake.value[0])) return 'cell head'
  if (snake.value.some((s) => key(s) === key(c))) return 'cell body'
  if (key(c) === key(food.value)) return 'cell food'
  return 'cell'
}

function setDir(dx: number, dy: number) {
  // 不允许 180 度掉头
  if (dir.value.x === -dx && dir.value.y === -dy) return
  dir.value = { x: dx, y: dy }
}

function step() {
  if (gameOver.value) return
  const head = snake.value[0]
  const next = { x: head.x + dir.value.x, y: head.y + dir.value.y }

  if (next.x < 0 || next.x >= SIZE || next.y < 0 || next.y >= SIZE) return end(false)
  if (snake.value.some((s) => key(s) === key(next))) return end(false)

  snake.value.unshift(next)
  if (key(next) === key(food.value)) {
    score.value += 1
    if (score.value >= TARGET) return end(true)
    spawnFood()
  } else {
    snake.value.pop()
  }
}

function end(success: boolean) {
  if (gameOver.value) return
  gameOver.value = true
  if (timer) clearInterval(timer)
  timer = undefined
  emit('finish', success)
}

function reset() {
  if (timer) clearInterval(timer)
  snake.value = [{ x: 6, y: 6 }, { x: 5, y: 6 }, { x: 4, y: 6 }]
  dir.value = { x: 1, y: 0 }
  score.value = 0
  gameOver.value = false
  spawnFood()
  timer = setInterval(step, 180)
}

let touchStart = { x: 0, y: 0 }
function onTouchStart(e: any) {
  touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY }
}
function onTouchEnd(e: any) {
  const dx = e.changedTouches[0].clientX - touchStart.x
  const dy = e.changedTouches[0].clientY - touchStart.y
  if (Math.abs(dx) < 20 && Math.abs(dy) < 20) return
  if (Math.abs(dx) > Math.abs(dy)) setDir(dx > 0 ? 1 : -1, 0)
  else setDir(0, dy > 0 ? 1 : -1)
}

onMounted(reset)
onUnmounted(() => { if (timer) clearInterval(timer) })
</script>

<style scoped lang="scss">
@use "@/design/tokens.scss" as *;

.game { display: flex; flex-direction: column; align-items: center; }
.game-bar { width: 100%; display: flex; justify-content: space-between; padding: 0 $sp-5; margin-bottom: 10px; }
.score { font-size: $fs-md; font-weight: $fw-black; color: $ink; }
.restart { font-size: $fs-base; color: $blue; font-weight: $fw-bold; }

.board {
  width: 288px;
  height: 288px;
  background: #eef2f8;
  border-radius: $r-md;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  box-shadow: inset 0 2px 8px rgba(43, 45, 66, .08);
}
.row { flex: 1; display: flex; gap: 2px; }
.cell {
  flex: 1;
  background: #fff;
  border-radius: 3px;
  &.body { background: $mint; }
  &.head { background: $mint-d; border-radius: 6px; }
  &.food { background: $coral; border-radius: 50%; }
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
