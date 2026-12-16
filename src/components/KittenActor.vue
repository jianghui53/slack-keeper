<template>
  <view class="stage" :class="[action, { live: animate, happy }]" @click="pat">
    <image class="tail" :style="rig.tail" src="/static/pets/huayuan/tail.webp"/>
    <image v-if="action === 'jump'" class="airborne" src="/static/pets/huayuan/airborne.webp"/>
    <image v-else class="body" :style="rig.body" src="/static/pets/huayuan/body.webp"/>
    <view class="neck" :style="rig.head">
      <view class="head">
        <view v-for="side in sides" :key="side" :class="['ear-base', side]">
          <image class="ear" src="/static/pets/huayuan/ear.webp"/>
        </view>
        <image class="face" src="/static/pets/huayuan/face.webp"/>
        <view v-for="side in sides" :key="'eye-' + side" :class="['socket', side]">
          <image class="iris" src="/static/pets/huayuan/eye.webp"/>
          <image class="lid" :src="eyelid"/>
        </view>
        <image class="mouth" src="/static/pets/huayuan/mouth.webp"/>
      </view>
    </view>
    <template v-if="action === 'jump'">
      <image class="paw paw-l" src="/static/pets/huayuan/paw.webp"/>
      <image class="paw paw-r" src="/static/pets/huayuan/paw.webp"/>
    </template>
    <template v-if="action === 'drink'">
      <image class="bowl" src="/static/pets/huayuan/bowl.webp"/>
      <view class="ripple"/>
      <image class="tongue" src="/static/pets/huayuan/tongue.webp"/>
    </template>
    <text v-if="happy" class="heart">♥</text>
  </view>
</template>

<script setup lang="ts">
import { computed, ref, onUnmounted } from 'vue'
import { kittenRig, eyelid } from '@/data/kitten'

const props = defineProps<{ level: number; animate: boolean; action: 'idle' | 'drink' | 'jump' }>()
const sides = ['left', 'right']
const rig = computed(() => kittenRig(props.level))
const happy = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
function pat() {
  if (!props.animate || props.action !== 'idle' || happy.value) return
  happy.value = true
  timer = setTimeout(() => { happy.value = false }, 1100)
}
defineExpose({ pat })
onUnmounted(() => clearTimeout(timer))
</script>

<style scoped>
.stage { position: relative; width: 100%; height: 100%; }
.stage image, .stage view, .heart { position: absolute; pointer-events: none; }
.tail { bottom: 7%; transform-origin: 10% 85%; }
.body { transform-origin: center bottom; }
.head, .face, .ear, .iris, .lid { top: 0; left: 0; width: 100%; height: 100%; }
.head { transform-origin: 50% 76%; transform: rotate(var(--angle)); }
.ear-base { width: 39%; height: 55%; top: -12%; }
.ear-base.left { left: 9%; }
.ear-base.right { right: 9%; }
.right { transform: scaleX(-1); }
.ear { transform-origin: 45% 80%; }
.socket { top: 39%; width: var(--eye); height: var(--eye); }
.socket.left { right: 57%; }
.socket.right { left: 57%; }
.lid { opacity: 0; }
.mouth { left: 41%; width: 18%; height: 17%; top: 54%; }
.live .body { animation: breathe 3s ease-in-out infinite alternate; }
.live .tail { animation: wag 2.7s ease-in-out infinite alternate; }
.live .ear { animation: twitch 5s ease infinite; }
.live .right .ear { animation-delay: .16s; }
.live.idle .iris { animation: blink 4.3s ease infinite; }
.live.idle .neck { animation: float-head 3s ease-in-out infinite alternate; }
.live.happy .head { animation: nuzzle 1.1s ease; }
.live.happy .iris { animation: none; opacity: 0; }
.happy .lid { opacity: 1; }
.heart { top: 10%; color: #ff738b; right: 10%; font-size: 25px; animation: rise 1.1s both; }
.airborne { left: 29%; width: 42%; height: 48%; bottom: 2%; }
.paw { width: 16%; height: 26%; bottom: 25%; transform-origin: 50% 90%; }
.paw-l { left: 26%; transform: rotate(-38deg); }
.paw-r { right: 26%; transform: rotate(38deg); }
.drink .neck { animation: lower 2.8s ease-in-out both; }
.drink .head { animation: straighten 2.8s ease-in-out both; }
.drink .iris { animation: close-eyes 2.8s both; }
.drink .lid { animation: smile 2.8s both; }
.tongue { left: 47.6%; top: 74%; width: 4.8%; height: 9%; opacity: 0; transform-origin: center top; animation: lap .28s .56s ease-in-out 6; }
.bowl { left: 34%; top: 79%; width: 32%; height: 13%; }
.ripple { top: 82.3%; left: 43%; width: 14%; height: 2%; border: 1px solid white; border-radius: 50%; opacity: 0; animation: wave .28s .67s ease-out 6; }
@keyframes breathe { to { transform: scale(1.017,1.035); } }
@keyframes float-head { to { transform: translateY(-2%); } }
@keyframes wag { from { transform: rotate(12deg); } to { transform: rotate(-19deg); } }
@keyframes twitch { 44%,52%,59% { transform: rotate(0); } 48%,55% { transform: rotate(-10deg); } }
@keyframes blink { 0%,42%,47%,87%,92%,100% { transform: scaleY(1); } 45%,90% { transform: scaleY(.06); } }
@keyframes nuzzle { 32% { transform: translateY(3%) rotate(-14deg); } 68% { transform: translateY(2%) rotate(5deg); } }
@keyframes rise { from { opacity: 0; transform: translateY(18px) scale(.6); } 35%,65% { opacity: 1; } to { opacity: 0; transform: translateY(-16px); } }
/* Six laps in the middle 60% of the 2.8 second check-in. */
@keyframes lower {
  0%,100% { transform: none; }
  20%,30%,40%,50%,60%,70%,80% { transform: translateY(var(--drop)); }
  25%,35%,45%,55%,65%,75% { transform: translateY(calc(var(--drop) + 1.8%)); }
}
@keyframes straighten { 0%,100% { transform: rotate(var(--angle)); } 20%,80% { transform: rotate(0); } }
@keyframes close-eyes { 0%,10%,90%,100% { opacity: 1; transform: scaleY(1); } 18%,82% { opacity: 0; transform: scaleY(.04); } }
@keyframes smile { 0%,14%,86%,100% { opacity: 0; } 18%,82% { opacity: 1; } }
@keyframes lap { 0%,100% { opacity: 0; transform: scaleY(.1); } 40%,60% { opacity: 1; transform: translateY(9%) scaleY(1); } }
@keyframes wave { from { opacity: 1; transform: scale(.2); } to { opacity: 0; transform: scale(1.2); } }
</style>
