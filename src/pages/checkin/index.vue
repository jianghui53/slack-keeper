<template>
  <view class="page">
    <AppStatusBar />

    <!-- 说明页 -->
    <view v-if="phase === 'detail' && item" class="detail">
      <view class="back" @click="cancel">← 返回</view>
      <view class="detail-card card">
        <view class="art" :class="'t-' + item.tone">
          <AppIcon :svg="behaviorSvg(item.icon)" :size="92" />
        </view>
        <text class="en">{{ item.enLabel }} / OBSERVATION</text>
        <view class="name">{{ item.name }}</view>
        <text class="desc">{{ item.desc }}</text>
        <view class="meta">
          <view class="chip"><text class="k">时长</text><text class="v">{{ item.durationMin }} 分钟</text></view>
          <view class="chip y"><text class="k">猫币</text><text class="v">+{{ item.coin }}</text></view>
        </view>
        <view class="exp-reward">完成后，当前伙伴获得 {{ item.durationMin }} 点经验</view>
        <view class="hint">
          <text class="hint-title">研究员须知</text>
          <text class="hint-text">{{ verifyHint }}</text>
          <text v-if="todayCount > 0" class="hint-sub">今日已完成 {{ todayCount }} 次，还剩 {{ item.dailyLimit - todayCount }} 次</text>
        </view>
        <view v-if="cooldown > 0" class="cooldown-tip">冷却中，还需 {{ cooldown }} 分钟</view>
        <view class="start" :class="{ disabled: cooldown > 0 }" @click="startObserve">开始观察</view>
        <view class="cancel" @click="cancel">取消</view>
      </view>
    </view>

    <!-- 进行中：light 动画 / timer 倒计时 -->
    <view v-else-if="phase === 'running'" class="running">
      <view class="back" @click="cancel">← 取消观察</view>
      <view class="run-card card">
        <text class="en">OBSERVING / {{ item?.enLabel }}</text>
        <view v-if="item?.verifyType === 'light'" class="light-anim">
          <view v-if="!drinking" class="ring"></view>
          <PetAvatar :breed="user.activePet" :size="drinking ? 180 : 120" :action="drinking ? 'drink' : 'idle'" />
        </view>
        <view v-else class="timer-box">
          <view class="clock">{{ formatClock(remainSec) }}</view>
          <text class="timer-tip">可以锁屏或切走，回来后长按收工</text>
          <view class="timer-bar"><view class="timer-fill" :style="{ width: timerPct + '%' }"></view></view>
        </view>
        <text class="run-tip">{{ item?.verifyType === 'light' ? (drinking ? '陪你一起喝口水～' : '正在记录这次小小摸鱼…') : '观察进行中，计时不会因锁屏重置。' }}</text>
      </view>
    </view>

    <!-- timer 收工：长按 3 秒 -->
    <view v-else-if="phase === 'confirming'" class="confirming">
      <view class="back" @click="cancel">← 取消观察</view>
      <view class="confirm-card card">
        <text class="en">OBSERVATION COMPLETE</text>
        <view class="name">观察时间到！</view>
        <text class="desc">长按下方按钮 3 秒收工，猫币到账。</text>
        <view
          class="hold-btn"
          :class="{ holding }"
          @touchstart="startHold"
          @touchend="endHold"
          @touchcancel="endHold"
          @mousedown="startHold"
          @mouseup="endHold"
          @mouseleave="endHold"
        >
          <view class="hold-fill" :style="{ width: holdPct + '%' }"></view>
          <text class="hold-text">{{ holding ? '收工中…' : '长按 3 秒收工' }}</text>
        </view>
      </view>
    </view>

    <!-- 结果页 -->
    <view v-else-if="phase === 'returning'" class="empty">回小窝啦…</view>
    <view v-else-if="phase === 'success'" class="success">
      <view class="result-card card">
        <text class="en">OBSERVATION LOGGED</text>
        <view class="earn">+{{ earned }}<text class="unit"> 猫币</text></view>
        <view v-if="capped" class="cap-tip">今日猫币已满，仍计入观察记录</view>
        <view class="pet-feedback">
          <PetAvatar :breed="user.activePet" :size="120" />
          <view class="bubble">{{ feedback }}</view>
        </view>
        <view class="result-meta">
          <text>{{ item?.name }} · {{ item?.durationMin }} 分钟 · 经验 +{{ item?.durationMin }}</text>
        </view>
        <PetExperience :pet="petStore.view(user.activePet)" compact />
        <view class="btn-row">
          <view class="btn ghost" @click="goPet">回小窝</view>
          <view class="btn primary" @click="again">再来一次</view>
        </view>
      </view>
    </view>

    <view v-else class="empty">
      <text>没有找到这个观察项目</text>
      <text class="empty-sub" @click="cancel">点这里返回</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { onLoad, onShow } from '@dcloudio/uni-app'
import type { BehaviorItem } from '@/types'
import AppStatusBar from '@/components/AppStatusBar.vue'
import AppIcon from '@/components/AppIcon.vue'
import PetExperience from '@/components/PetExperience.vue'
import PetAvatar from '@/components/PetAvatar.vue'
import { behaviorMap } from '@/data/behaviors'
import { behaviorLines, speciesOf } from '@/data/pets'
import { behaviorSvg } from '@/data/svgs'
import { formatClock } from '@/utils/time'
import { useUserStore } from '@/stores/user'
import { useCoinStore } from '@/stores/coin'
import { useCheckinStore } from '@/stores/checkin'
import { usePetStore } from '@/stores/pet'

const user = useUserStore()
const coin = useCoinStore()
const checkin = useCheckinStore()
const petStore = usePetStore()

const item = ref<BehaviorItem | null>(null)
const phase = ref<'detail' | 'running' | 'confirming' | 'returning' | 'success'>('detail')
const earned = ref(0)
const capped = ref(false)

const drinking = computed(() => user.activePet === 'cat_huayuan' && item.value?.id === 'hydrate')
const feedback = ref('')
const remainSec = ref(0)
const startedAt = ref(0)
const holdPct = ref(0)
const holding = ref(false)
const tick = ref(Date.now())

let tickTimer: ReturnType<typeof setInterval> | undefined
let lightTimer: ReturnType<typeof setTimeout> | undefined
let holdTimer: ReturnType<typeof setInterval> | undefined

const verifyHint = computed(() =>
  item.value?.verifyType === 'timer'
    ? '点开始后计时，锁屏也照常走；回到前台长按 3 秒收工。'
    : '点开始后稍等一秒，这次观察就记录好了。',
)
const cooldown = computed(() => {
  void tick.value
  return item.value ? checkin.cooldownLeftMin(item.value.id, item.value.cooldownMin) : 0
})
const todayCount = computed(() => item.value ? checkin.countToday(item.value.id, 'behavior') : 0)
const timerPct = computed(() => {
  if (!item.value) return 0
  const total = item.value.durationMin * 60
  return Math.min(100, Math.round(((total - remainSec.value) / total) * 100))
})

onLoad((options) => {
  const found = behaviorMap[options?.id ?? '']
  if (found) {
    item.value = found
    phase.value = 'detail'
  }
})

function cleanupTimers() {
  if (tickTimer) clearInterval(tickTimer)
  if (lightTimer) clearTimeout(lightTimer)
  if (holdTimer) clearInterval(holdTimer)
  tickTimer = lightTimer = holdTimer = undefined
}

function startObserve() {
  const current = item.value
  if (!current) return
  if (cooldown.value > 0) {
    uni.showToast({ title: `${cooldown.value} 分钟后可再来`, icon: 'none' })
    return
  }
  if (todayCount.value >= current.dailyLimit) {
    uni.showToast({ title: '今日次数已满，明天再来', icon: 'none' })
    return
  }

  startedAt.value = Date.now()
  phase.value = 'running'
  tick.value = Date.now()

  if (current.verifyType === 'light') {
    lightTimer = setTimeout(() => finish(), drinking.value ? 2800 : 1000)
  } else {
    remainSec.value = current.durationMin * 60
    tickTimer = setInterval(() => refreshTimer(), 500)
  }
}

// 用时间戳差计算，锁屏/切后台回来不会重置
function refreshTimer() {
  const current = item.value
  if (!current) return
  const elapsed = Math.floor((Date.now() - startedAt.value) / 1000)
  remainSec.value = Math.max(0, current.durationMin * 60 - elapsed)
  if (remainSec.value === 0) {
    if (tickTimer) clearInterval(tickTimer)
    tickTimer = undefined
    phase.value = 'confirming'
  }
}

onShow(() => {
  coin.ensureToday()
  if (phase.value === 'running' && item.value?.verifyType === 'timer') refreshTimer()
})

function startHold() {
  if (holding.value) return
  holding.value = true
  holdPct.value = 0
  holdTimer = setInterval(() => {
    holdPct.value = Math.min(100, holdPct.value + 100 / 30)
    if (holdPct.value >= 100) finish()
  }, 100)
}

function endHold() {
  holding.value = false
  if (holdTimer) clearInterval(holdTimer)
  holdTimer = undefined
  if (phase.value !== 'success') holdPct.value = 0
}

function finish() {
  const current = item.value
  if (!current || (phase.value !== 'running' && phase.value !== 'confirming')) return
  cleanupTimers()

  const actual = coin.earn(current.coin)
  earned.value = actual
  capped.value = actual < current.coin
  checkin.add({
    itemId: current.id,
    kind: 'behavior',
    coinEarned: actual,
    verifyType: current.verifyType,
    startedAt: startedAt.value || Date.now(),
  })
  const from = petStore.view(user.activePet).level
  const leveled = petStore.addExp(user.activePet, current.durationMin)
  const base = behaviorLines[current.id] || speciesOf(user.activePet).lines[current.durationMin % 5]
  feedback.value = base
  if (leveled) {
    phase.value = 'returning'
    petStore.celebration = { breed: user.activePet, from, coins: actual, exp: current.durationMin }
    uni.reLaunch({
      url: '/pages/pet/home',
      fail: () => {
        phase.value = 'success'
        feedback.value = '升级啦，回小窝看看吧！'
      },
    })
    return
  }
  phase.value = 'success'
}

function cancel() {
  cleanupTimers()
  uni.navigateBack()
}

function goPet() {
  uni.reLaunch({ url: '/pages/pet/home' })
}

function again() {
  cleanupTimers()
  holdPct.value = 0
  earned.value = 0
  capped.value = false
  if (item.value) {
    uni.redirectTo({ url: `/pages/checkin/index?id=${item.value.id}&kind=behavior` })
  }
}

onUnmounted(cleanupTimers)
</script>

<style scoped lang="scss">
@use "@/design/tokens.scss" as *;

.back {
  font-size: $fs-base;
  color: $ink2;
  padding: $sp-3 $sp-5;
}

.detail-card, .run-card, .confirm-card, .result-card {
  margin: 8px $sp-5;
  padding: $sp-5 $sp-4;
  text-align: center;
}

.detail-card {
  .art {
    height: 132px;
    border-radius: $r-lg;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .t-coral { background: $soft-coral; }
  .t-mint { background: $soft-mint; }
  .t-blue { background: $soft-blue; }
  .t-lemon { background: $soft-lemon; }

  .en { display: block; font-size: $fs-xs; letter-spacing: 2px; color: $ink2; font-weight: $fw-heavy; margin-top: 14px; }
  .name { font-size: $fs-3xl; font-weight: $fw-black; margin-top: 2px; }
  .desc { display: block; font-size: $fs-base; color: $ink2; margin-top: 6px; }

  .exp-reward { margin-top: 10px; color: $mint-d; font-size: $fs-sm; font-weight: $fw-bold; }
  .meta { display: flex; gap: 8px; margin-top: 16px; }
  .chip {
    flex: 1;
    background: $soft-blue;
    border-radius: $r-md;
    padding: 10px;
    .k { display: block; font-size: $fs-sm; color: $ink2; }
    .v { display: block; font-size: $fs-lg; font-weight: $fw-black; }
    &.y { background: $soft-lemon; }
  }

  .hint {
    background: $soft-mint;
    border-radius: $r-md;
    padding: 12px;
    margin-top: 14px;
    text-align: left;
  }
  .hint-title { display: block; font-size: $fs-sm; color: $mint-d; font-weight: $fw-black; }
  .hint-text { display: block; font-size: $fs-base; color: $ink; margin-top: 4px; line-height: 1.5; }
  .hint-sub { display: block; font-size: $fs-sm; color: $ink2; margin-top: 6px; }

  .cooldown-tip { margin-top: 10px; font-size: $fs-sm; color: $coral-d; }
  .start {
    margin-top: 18px;
    background: $coral;
    color: #fff;
    border-radius: $r-lg;
    text-align: center;
    font-size: $fs-lg;
    font-weight: $fw-black;
    letter-spacing: 1px;
    padding: $sp-4;
    box-shadow: $shadow-btn;
  }
  .start.disabled { opacity: .5; }
  .cancel { margin-top: 12px; font-size: $fs-base; color: $ink2; }
}

.run-card, .confirm-card {
  .en { display: block; font-size: $fs-xs; letter-spacing: 2px; color: $blue; font-weight: $fw-heavy; }
  .name { font-size: $fs-2xl; font-weight: $fw-black; margin-top: 4px; }
  .desc { display: block; font-size: $fs-base; color: $ink2; margin-top: 6px; }

  .light-anim {
    position: relative;
    height: 180px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 12px;
    .ring {
      position: absolute;
      width: 160px;
      height: 160px;
      border-radius: 50%;
      border: 3px dashed $mint;
      animation: spin 4s linear infinite;
    }
  }
  .timer-box { margin-top: 18px; }
  .clock { font-size: 52px; font-weight: $fw-black; letter-spacing: 2px; }
  .timer-tip { display: block; font-size: $fs-sm; color: $ink2; margin-top: 4px; }
  .timer-bar { height: 8px; background: #e9edf5; border-radius: 6px; margin-top: 16px; overflow: hidden; }
  .timer-fill { height: 100%; background: $blue; border-radius: 6px; transition: width .5s linear; }
  .run-tip { display: block; font-size: $fs-base; color: $ink2; margin-top: 14px; }

  .hold-btn {
    position: relative;
    margin-top: 24px;
    height: 54px;
    border-radius: $r-md;
    background: $ink;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    .hold-fill { position: absolute; left: 0; top: 0; bottom: 0; background: $coral; transition: width .1s linear; }
    .hold-text { position: relative; z-index: 2; color: #fff; font-size: $fs-lg; font-weight: $fw-black; }
    &.holding .hold-text { opacity: .9; }
  }
}

.result-card {
  .en { display: block; font-size: $fs-xs; letter-spacing: 2px; color: $mint-d; font-weight: $fw-heavy; }
  .earn {
    font-size: 48px;
    font-weight: $fw-black;
    color: $coral-d;
    margin-top: 6px;
    animation: pop .4s ease-out;
    .unit { font-size: $fs-lg; }
  }
  .cap-tip { font-size: $fs-sm; color: $coral-d; margin-top: 4px; }
  .pet-feedback { position: relative; margin-top: 8px; }
  .bubble {
    display: inline-block;
    background: $soft-coral;
    color: $coral-d;
    font-size: $fs-base;
    font-weight: $fw-bold;
    padding: 8px 12px;
    border-radius: 12px 12px 12px 2px;
    transform: rotate(-2deg);
    margin-top: -12px;
  }
  .result-meta { font-size: $fs-sm; color: $ink2; margin-top: 14px; }
  .btn-row { display: flex; gap: 10px; margin-top: 20px; }
  .btn {
    flex: 1;
    padding: 14px;
    border-radius: $r-md;
    font-size: $fs-md;
    font-weight: $fw-black;
    &.ghost { background: $soft-blue; color: $blue; }
    &.primary { background: $coral; color: #fff; box-shadow: $shadow-btn; }
  }
}

@keyframes spin { to { transform: rotate(360deg); } }
@keyframes pop {
  0% { transform: scale(.6); opacity: 0; }
  70% { transform: scale(1.15); }
  100% { transform: scale(1); opacity: 1; }
}
</style>
