import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { UserProfile } from '@/types'
import { storage } from '@/services/storage'
import { STARTER_BREED, getBreed } from '@/data/pets'
import { uuid } from '@/utils/id'
import { usePetStore } from './pet'

export const useUserStore = defineStore('user', () => {
  const profile = ref<UserProfile | null>(storage.readUser())

  // 当前激活的品种 id（兜底到初始品种，避免空状态崩溃）。
  const activePet = computed<string>(() => profile.value?.activePet ?? STARTER_BREED)
  const ownedPets = computed<string[]>(() => profile.value?.ownedPets ?? [STARTER_BREED])

  // 展示用的已拥有列表：过滤掉隐藏占位品种（如未上线的 dog_shiba），
  // 数据仍保留在 ownedPets 中，等对应物种上线后自动恢复展示。
  const visibleOwnedPets = computed<string[]>(() =>
    ownedPets.value.filter((id) => !getBreed(id).hidden),
  )

  function owns(breedId: string): boolean {
    return ownedPets.value.includes(breedId)
  }

  // 引导建档：只拥有所选的初始品种，从 1 级开始。
  function create(nickname: string, breedId: string) {
    profile.value = {
      id: uuid(),
      nickname: nickname || '研究员',
      activePet: breedId,
      ownedPets: [breedId],
      createdAt: Date.now(),
    }
    storage.writeUser(profile.value)
    // 建档即创建该品种的 1 级养成状态，保证后续只读访问能拿到对象。
    usePetStore().ensure(breedId)
  }

  function setActive(breedId: string) {
    if (!profile.value || !owns(breedId)) return
    profile.value.activePet = breedId
    storage.writeUser(profile.value)
    usePetStore().ensure(breedId)
  }

  // 解锁/购买一个品种：加入已拥有列表，并创建一只 1 级新宠物；不自动切换（由调用方决定）。
  function unlock(breedId: string) {
    if (!profile.value || owns(breedId)) return
    profile.value.ownedPets = [...profile.value.ownedPets, breedId]
    storage.writeUser(profile.value)
    usePetStore().ensure(breedId)
  }

  function reset() {
    profile.value = null
  }

  // 给模板用：当前品种的显示名。
  const activeBreedName = computed(() => getBreed(activePet.value).name)

  return { profile, activePet, ownedPets, visibleOwnedPets, activeBreedName, owns, create, setActive, unlock, reset }
})
