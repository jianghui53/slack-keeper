import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Pet } from '@/types'
import { storage } from '@/services/storage'
import { levelFromExp, defaultPet } from '@/data/pets'
import { now } from '@/utils/time'
import { useCoinStore } from './coin'

const DECAY_PER_HOUR = 2
const DECAY_FLOOR = 20

type Action = 'feed' | 'play' | 'bath' | 'touch'
const COST: Record<Action, number> = { feed: 10, play: 20, bath: 15, touch: 0 }

export const usePetStore = defineStore('pet', () => {
  const pets = ref<Record<string, Pet>>(storage.readPets())

  const celebration = ref<{ breed: string; from: number; coins: number; exp: number } | null>(null)

  function persist() {
    storage.writePets(pets.value)
  }

  // 确保某品种的养成状态存在；不存在则新建一只 1 级宠物并持久化（带副作用，仅在命令式动作里调用）。
  function ensure(breedId: string): Pet {
    let p = pets.value[breedId]
    if (!p) {
      p = defaultPet(breedId)
      pets.value = { ...pets.value, [breedId]: p }
      persist()
    }
    return p
  }

  // 命令式安全访问（喂食/玩耍/加经验等动作调用，保证对象存在）。
  function get(breedId: string): Pet {
    return ensure(breedId)
  }

  // 只读访问：给 computed / 模板用，不写存储、不产生副作用，避免破坏响应式依赖追踪。
  function view(breedId: string): Pet {
    return pets.value[breedId] || defaultPet(breedId)
  }

  // 进入小窝时按 lastDecayAt 到现在的小时数衰减（每小时 -2，下限 20），覆盖所有已拥有品种。
  function decay() {
    const t = now()
    let changed = false
    Object.values(pets.value).forEach((p) => {
      const hours = Math.floor((t - p.lastDecayAt) / 3600000)
      if (hours > 0) {
        const amount = hours * DECAY_PER_HOUR
        p.satiety = Math.max(DECAY_FLOOR, p.satiety - amount)
        p.mood = Math.max(DECAY_FLOOR, p.mood - amount)
        p.bond = Math.max(DECAY_FLOOR, p.bond - amount)
        p.cleanliness = Math.max(DECAY_FLOOR, p.cleanliness - amount)
        // 只推进已衰减的整小时，保留不足 1 小时的零头。
        p.lastDecayAt += hours * 3600000
        changed = true
      }
    })
    if (changed) persist()
  }

  function interact(breedId: string, action: Action): { ok: boolean; cost: number; message: string } {
    const cost = COST[action]
    if (cost > 0 && !useCoinStore().spend(cost)) {
      return { ok: false, cost, message: '猫币不够，去摸个鱼吧' }
    }
    const p = get(breedId)
    if (action === 'feed') p.satiety = Math.min(100, p.satiety + 10)
    else if (action === 'play') p.mood = Math.min(100, p.mood + 15)
    else if (action === 'bath') p.cleanliness = Math.min(100, p.cleanliness + 20)
    else p.bond = Math.min(100, p.bond + 8)
    persist()
    const messages: Record<Action, string> = {
      feed: '吃饱啦，谢谢你 🐟',
      play: '再玩一会儿嘛！',
      bath: '香喷喷，舒服～',
      touch: '呼噜呼噜……（开心）',
    }
    return { ok: true, cost, message: messages[action] }
  }

  function addExp(breedId: string, minutes: number): boolean {
    const p = get(breedId)
    p.exp += minutes
    const nextLevel = levelFromExp(p.exp)
    const leveledUp = nextLevel > p.level
    p.level = nextLevel
    persist()
    return leveledUp
  }

  // 清空数据后重置内存中的宠物状态，避免旧数据被重新写回存储。
  function reset() {
    celebration.value = null
    pets.value = {}
    persist()
  }

  return { pets, celebration, ensure, get, view, decay, interact, addExp, reset }
})
