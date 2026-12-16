<template>
  <view class="page">
    <AppStatusBar />
    <view class="scroll-area">
      <view class="pethead">
        <view>
          <text class="en">PET CORNER</text>
          <view class="title">我的小窝</view>
        </view>
        <text class="more" @click="goCollection">图鉴 →</text>
      </view>

      <!-- 已拥有伙伴：一排约 5 个、两排约 10 个；装得下就全显示，装不下才折叠出“更多” -->
      <view class="switcher">
        <view
          v-for="id in switcherIds"
          :key="id"
          class="chip"
          :class="{ on: user.activePet === id }"
          @click="switchTo(id)"
        >
          <PetAvatar :breed="id" :size="40" :animate="false" />
          <text class="chip-name">{{ breedName(id) }}</text>
        </view>
        <view v-if="showMoreChip" class="chip more" @click="goCollection">
          <text class="plus">+</text>
          <text class="chip-name">更多</text>
        </view>
      </view>

      <view class="room">
        <view class="sun"></view>
        <view class="cloud"></view>
        <view class="mat"></view>
        <!-- 已装备的装扮：按 slot 叠加在场景中 -->
        <image v-if="wallDecor" class="decor wall" :src="wallDecor" mode="aspectFit" />
        <image v-if="cornerDecor" class="decor corner" :src="cornerDecor" mode="aspectFit" />
        <image v-if="floorDecor" class="decor floor" :src="floorDecor" mode="aspectFit" />
        <view class="lv">LV.{{ pet.level }} {{ levelName }}{{ growthStage }}</view>
        <view class="chat" :class="{ raised: growthStage }">{{ bubble }}</view>
        <view class="bigpet" :class="{ grown: growthStage }">
          <PetAvatar ref="companion" :breed="user.activePet" :size="180" />
        </view>
      </view>

      <PetExperience :pet="pet" />
      <view class="stats2">
        <ProgressBar label="🍚 饱食度" :value="pet.satiety" color="#FF6B6B" />
        <ProgressBar label="😺 心情值" :value="pet.mood" color="#3FCFC0" />
        <ProgressBar label="💛 亲密度" :value="pet.bond" color="#FFE066" />
        <ProgressBar label="🛁 清洁度" :value="pet.cleanliness" color="#4A5CFF" />
      </view>

      <view class="acts">
        <view v-for="act in actions" :key="act.key" class="act" @click="doAction(act.key)">
          <AppIcon :svg="actionSvg(act.key)" :size="28" />
          <text class="b">{{ act.label }}</text>
          <text class="s">{{ act.cost }}</text>
        </view>
      </view>

      <view class="section-head" @click="goShop">
        <view>
          <text class="en">SHOP</text>
          <view class="title">商场</view>
        </view>
        <text class="more">去逛逛 →</text>
      </view>
    </view>
    <AppTabBar :current="3" />
    <PetCelebration v-if="reward" :pet="pet" :reward="reward" @close="reward = null" />
  </view>
</template>

<script setup lang="ts">
import PetCelebration from '@/components/PetCelebration.vue'
import { growthIndex, growthNames } from '@/data/kitten'
import { computed, ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import AppStatusBar from '@/components/AppStatusBar.vue'
import AppTabBar from '@/components/AppTabBar.vue'
import AppIcon from '@/components/AppIcon.vue'
import PetExperience from '@/components/PetExperience.vue'
import PetAvatar from '@/components/PetAvatar.vue'
import ProgressBar from '@/components/ProgressBar.vue'
import { speciesOf, getBreed, STARTER_BREED } from '@/data/pets'
import { actionSvg } from '@/data/svgs'
import { decorMap } from '@/data/decorations'
import { useUserStore } from '@/stores/user'
import { useCoinStore } from '@/stores/coin'
import { usePetStore } from '@/stores/pet'
import { useDecorStore } from '@/stores/decor'

const user = useUserStore()
const coin = useCoinStore()
const petStore = usePetStore()
const decor = useDecorStore()

// 已装备装扮的 data URI（按场景 slot 叠加）
function decorUri(slot: 'floor' | 'corner' | 'wall') {
  const id = decor.equippedIn(slot)
  return id ? (decorMap[id]?.uri ?? null) : null
}
const wallDecor = computed(() => decorUri('wall'))
const cornerDecor = computed(() => decorUri('corner'))
const floorDecor = computed(() => decorUri('floor'))

const reward = ref<typeof petStore.celebration>(null)
onShow(() => {
  if (petStore.celebration?.breed === user.activePet) {
    reward.value = petStore.celebration
    petStore.celebration = null
  }
  coin.ensureToday()
  petStore.decay()
})

// 切换条：一行约 5 个、两排最多 10 个。装得下就全显示；超出 10 个才折叠成前 9 + “更多”。
const MAX_CHIPS = 10
const switcherIds = computed(() =>
  user.visibleOwnedPets.length > MAX_CHIPS
    ? user.visibleOwnedPets.slice(0, MAX_CHIPS - 1)
    : user.visibleOwnedPets,
)
const showMoreChip = computed(() => user.visibleOwnedPets.length > MAX_CHIPS)

const pet = computed(() => petStore.view(user.activePet))
const growthStage = computed(() => {
  if (user.activePet !== STARTER_BREED) return ''
  const level = pet.value.level
  return ' · ' + growthNames[growthIndex(level)]
})
const levelName = computed(() => speciesOf(user.activePet).levelNames[pet.value.level - 1])
const bubble = computed(() => {
  const lines = speciesOf(user.activePet).lines
  return lines[pet.value.level % lines.length]
})

const companion = ref<InstanceType<typeof PetAvatar>>()
const actions = [
  { key: 'feed', label: '喂食', cost: '-10 币' },
  { key: 'play', label: '玩耍', cost: '-20 币' },
  { key: 'bath', label: '洗澡', cost: '-15 币' },
  { key: 'touch', label: '抚摸', cost: '免费' },
]

function doAction(action: 'feed' | 'play' | 'bath' | 'touch') {
  const res = petStore.interact(user.activePet, action)
  if (res.ok && action === 'touch') companion.value?.pat()
  uni.showToast({ title: res.message, icon: 'none' })
}

function breedName(id: string) {
  return getBreed(id).name
}

function switchTo(id: string) {
  if (user.activePet === id) return
  user.setActive(id)
  uni.showToast({ title: `已切换到${breedName(id)}`, icon: 'none' })
}

function goCollection() {
  uni.navigateTo({ url: '/pages/pet/collection' })
}

function goShop() {
  uni.navigateTo({ url: '/pages/pet/shop' })
}
</script>

<style scoped lang="scss">
@use "@/design/tokens.scss" as *;

.pethead {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12px;

  .en { display: block; font-size: $fs-xs - 1px; color: $mint-d; letter-spacing: 2px; font-weight: $fw-heavy; }
  .title { display: block; font-size: $fs-3xl; font-weight: $fw-black; margin-top: 2px; }
  .more {
    font-size: $fs-sm;
    font-weight: $fw-bold;
    color: $mint-d;
    background: $soft-mint;
    padding: 6px 12px;
    border-radius: $r-pill;
  }
}

.switcher {
  margin-top: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 9px;

  .chip {
    flex: 0 0 auto;
    width: 60px;
    background: #fff;
    border-radius: 14px;
    padding: 6px 4px 4px;
    text-align: center;
    box-shadow: 0 4px 10px rgba(43, 45, 66, .07);
    border: 2px solid transparent;
    transition: border-color .2s;

    &.on { border-color: $coral; }
    .chip-name { display: block; font-size: $fs-xs - 1px; color: $ink2; margin-top: 2px; }

    &.more {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: $mint-d;
      background: $soft-mint;
      .plus { font-size: 22px; font-weight: $fw-black; line-height: 1; margin-top: 4px; }
    }
  }
}

.room {
  margin-top: 12px;
  height: 306px;
  border-radius: 20px;
  background: linear-gradient(160deg, #DFF6F2, #EAF0FF);
  position: relative;
  overflow: hidden;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .6);

  .sun { position: absolute; right: 20px; top: 16px; width: 44px; height: 44px; border-radius: 50%; background: $lemon; opacity: .85; }
  .cloud { position: absolute; left: 18px; top: 22px; width: 56px; height: 18px; background: #fff; border-radius: 20px; opacity: .8; }
  .cloud::after { content: ""; position: absolute; width: 28px; height: 28px; background: #fff; border-radius: 50%; top: -12px; left: 12px; }
  .mat { position: absolute; bottom: 22px; left: 50%; transform: translateX(-50%); width: 200px; height: 44px; background: $coral; border-radius: 50%; opacity: .9; }
  .decor { position: absolute; pointer-events: none; z-index: 2;
    &.wall { top: 8px; left: 50%; transform: translateX(-50%); width: 120px; height: 70px; opacity: .9; }
    &.corner { right: 12px; bottom: 58px; width: 74px; height: 74px; }
    &.floor { bottom: 16px; left: 50%; transform: translateX(-50%); width: 130px; height: 54px; z-index: 1; }
  }
  .lv { position: absolute; top: 12px; left: 12px; background: $mint; color: #fff; font-size: $fs-xs; font-weight: $fw-heavy; padding: 5px 10px; border-radius: $r-md; z-index: 4; }
  .chat {
    position: absolute;
    top: 74px;
    left: 50%;
    transform: translateX(-50%) rotate(-2deg);
    background: #fff;
    border-radius: $r-md;
    padding: 8px 12px;
    font-size: $fs-sm;
    font-weight: $fw-bold;
    box-shadow: 0 4px 12px rgba(43, 45, 66, .12);
    white-space: nowrap;
    z-index: 4;
  }
  .chat.raised { top: 45px; }
  .bigpet.grown { bottom: 25px; }
  .bigpet { position: absolute; bottom: 40px; left: 50%; transform: translateX(-50%); width: 180px; height: 180px; z-index: 3; }
}

.stats2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px 14px;
  margin-top: 14px;
}

.acts {
  display: flex;
  gap: $sp-2;
  margin-top: 16px;

  .act {
    flex: 1;
    background: #fff;
    border-radius: 14px;
    padding: 9px 2px;
    text-align: center;
    box-shadow: 0 5px 12px rgba(43, 45, 66, .07);

    .b { display: block; font-size: $fs-sm; margin-top: 3px; }
    .s { display: block; font-size: $fs-xs - 1px; color: $coral-d; font-weight: $fw-bold; }
  }
}
</style>
