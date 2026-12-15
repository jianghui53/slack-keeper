import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { DecorSlot, DecorState } from '@/types'
import { storage } from '@/services/storage'
import { decorMap } from '@/data/decorations'

export const useDecorStore = defineStore('decor', () => {
  const state = ref<DecorState>(storage.readDecor())

  const owned = computed(() => state.value.owned)
  const equipped = computed(() => state.value.equipped)

  function persist() { storage.writeDecor(state.value) }

  function owns(id: string) { return state.value.owned.includes(id) }

  // 购买：扣币在调用方完成（避免两个 store 互相依赖的循环），这里只记拥有。
  function acquire(id: string) {
    if (!decorMap[id] || owns(id)) return
    state.value.owned = [...state.value.owned, id]
    persist()
  }

  // 装备：同一 slot 只能有一件；传 null 可卸下。
  function equip(id: string | null) {
    if (id === null) return
    const item = decorMap[id]
    if (!item || !owns(id)) return
    // 再点一次已装备的物件则卸下
    if (state.value.equipped[item.slot] === id) {
      state.value.equipped[item.slot] = null
    } else {
      state.value.equipped[item.slot] = id
    }
    persist()
  }

  function equippedIn(slot: DecorSlot): string | null {
    return state.value.equipped[slot] ?? null
  }

  function reset() {
    state.value = { owned: [], equipped: { floor: null, corner: null, wall: null } }
    persist()
  }

  return { state, owned, equipped, owns, acquire, equip, equippedIn, reset }
})
