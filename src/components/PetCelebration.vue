<template>
  <view class="veil" @touchmove.stop.prevent>
    <view class="card-up">
      <view class="kicker">✦　小窝成长纪念　✦</view>
      <view class="headline">{{ revealed ? pet.name + '长大啦！' : '看，' + pet.name + '在发光' }}</view>
      <view class="scene">
        <view class="sunburst"/>
        <view class="halo"/>
        <view class="rug"/>
        <view class="before"><PetAvatar :breed="pet.breed" :level="reward.from" :animate="false" :size="184"/></view>
        <view class="jump"><PetAvatar :breed="pet.breed" action="jump" :size="184"/></view>
        <view class="after"><PetAvatar :breed="pet.breed" :size="184"/></view>
        <view v-for="(angle,i) in angles" :key="i" class="orbit" :style="{ transform: 'rotate(' + angle + 'deg)' }">
          <text class="spark" :style="{ color: colors[i % 3], animationDelay: (1.16 + i % 4 * .07) + 's' }">{{ i % 2 ? '✦' : '●' }}</text>
        </view>
      </view>
      <view class="level">Lv.{{ reward.from }}　→　Lv.{{ pet.level }}</view>
      <view class="title-up">{{ title }}</view>
      <view class="rewards">经验 +{{ reward.exp }}　·　猫币 +{{ reward.coins }}</view>
      <view class="done" @click="emit('close')">{{ revealed ? '抱抱它' : '跳过动画' }}</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import PetAvatar from './PetAvatar.vue'
import { speciesOf, STARTER_BREED } from '@/data/pets'
import { growthIndex, growthNames } from '@/data/kitten'
import type { Pet } from '@/types'

const props = defineProps<{ pet: Pet; reward: { from: number; coins: number; exp: number } }>()
const emit = defineEmits(['close'])
const title = computed(() => {
  const pet = props.pet
  const stage = pet.breed === STARTER_BREED ? growthNames[growthIndex(pet.level)] + ' · ' : ''
  return stage + speciesOf(pet.breed).levelNames[pet.level - 1]
})
const angles = Array.from({ length: 18 }, (_, i) => i * 20)
const colors = ['#f89a49', '#f67383', '#48b7aa']
const revealed = ref(false)
let timer: ReturnType<typeof setTimeout>
onMounted(() => { timer = setTimeout(() => { revealed.value = true }, 1470) })
onUnmounted(() => clearTimeout(timer))
</script>

<style scoped>
.veil { position: fixed; inset: 0; z-index: 9999; display: flex; align-items: center; justify-content: center; background: rgba(45,32,48,.58); }
.card-up { overflow: hidden; text-align: center; width: 88%; max-width: 350px; max-height: 96vh; overflow-y: auto; padding: 24px 0 20px; box-sizing: border-box; color: #583a38; background: linear-gradient(#fff7df,#ffedce 54%,#fffaf2 80%); border: 3px solid #fff; border-radius: 32px; animation: enter .38s both; }
.kicker { font-size: 13px; color: #a76232; font-weight: 700; }
.headline { font-size: 24px; font-weight: 900; margin-top: 7px; }
.scene { position: relative; height: 232px; overflow: hidden; pointer-events: none; }
.scene > view { position: absolute; left: 50%; }
.scene .sunburst { width: 320px; height: 320px; top: -44px; margin-left: -160px; background: repeating-conic-gradient(#fff9 0deg 10deg,transparent 10deg 25deg); mask-image: radial-gradient(black, transparent 69%); animation: spin 25s linear infinite; }
.halo { width: 186px; height: 186px; margin-left: -93px; top: 25px; border-radius: 50%; background: #fff9df; box-shadow: 0 0 35px 12px #ffda72; animation: glow 2.3s both; }
.rug { width: 164px; margin-left: -82px; height: 29px; border-radius: 50%; background: #f4b599; bottom: 12px; box-shadow: 0 4px 0 #d88668; }
.before,.after,.jump { width: 184px; height: 184px; margin-left: -92px; bottom: 14px; transform-origin: center bottom; }

.before { animation: gather 1s both; }
.jump { animation: leap .9s .96s both; }
.after { animation: land .72s 1.79s both; }
.orbit { top: 50%; width: 0; height: 0; }
.spark { position: absolute; font-size: 18px; animation: burst 1.5s both; }
.level { display: inline-block; background: #673f3c; color: #fff5cc; font-size: 16px; padding: 6px 19px; border-radius: 18px; font-weight: 800; animation: enter .45s 1.45s both; }
.title-up { font-size: 19px; margin: 9px 0 4px; font-weight: 800; animation: enter .45s 1.65s both; }
.rewards { font-size: 14px; color: #945233; }
.done { margin: 18px 24px 0; padding: 12px; border-radius: 20px; background: #ff806c; color: white; font-weight: bold; }
@keyframes enter { from { opacity: 0; transform: translateY(12px) scale(.9); } to { opacity: 1; transform: none; } }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes glow { 0% { opacity: 0; transform: scale(.3); } 46% { opacity: 1; transform: scale(1.15); } 100% { opacity: .42; transform: scale(.95); } }
@keyframes gather { 0%,50% { transform: scale(1); } 90% { transform: scale(1.09,.84); opacity: 1; } 100% { opacity: 0; transform: translateY(-8px); } }
@keyframes leap { 0%,100% { opacity: 0; } 10%,90% { opacity: 1; } 45% { transform: translateY(-31px) rotate(-7deg); } 66% { transform: translateY(-26px) rotate(6deg); } }
@keyframes land { 0% { opacity: 0; transform: translateY(-13px); } 17% { opacity: 1; transform: scale(1.08,.9); } 50% { transform: translateY(-8px); } 100% { opacity: 1; transform: none; } }
@keyframes burst { from { opacity: 0; transform: translateY(-30px); } 24%,65% { opacity: 1; } to { opacity: 0; transform: translateY(-158px) rotate(145deg); } }
</style>
