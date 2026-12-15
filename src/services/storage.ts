import type { CheckInRecord, DecorState, Pet, Settings, UserProfile, Wallet } from '@/types'
import { emptyPets } from '@/data/pets'
import { dateKey } from '@/utils/time'

// 旧数据 → 新品种模型的映射（仅用于一次性迁移）。
const OLD_BREED_MAP: Record<string, string> = { cat: 'cat_huayuan', dog: 'dog_shiba' }

// 旧 UserProfile 用 petType；新版用 activePet + ownedPets。
function migrateUser(raw: any): UserProfile {
  const oldType: 'cat' | 'dog' = raw.petType === 'dog' ? 'dog' : 'cat'
  return {
    id: raw.id,
    nickname: raw.nickname || '研究员',
    activePet: OLD_BREED_MAP[oldType],
    // 旧版猫狗可自由切换，迁移后两只都保留为已拥有。
    ownedPets: ['cat_huayuan', 'dog_shiba'],
    createdAt: raw.createdAt || Date.now(),
  }
}

// 旧 pets 存储键为 'cat'/'dog'，Pet 含 type 字段；新版键为 breedId，Pet 含 breed。
function migratePets(raw: any): Record<string, Pet> {
  const out: Record<string, Pet> = {}
  for (const k of Object.keys(raw)) {
    const breedId = OLD_BREED_MAP[k]
    if (!breedId) continue
    const p: any = { ...raw[k] }
    delete p.type
    p.breed = breedId
    out[breedId] = p
  }
  return out
}

// 本地存储唯一出入口。后续接云开发时只替换本文件的读写实现，业务代码不动。
const KEYS = {
  user: 'slacklab.user',
  wallet: 'slacklab.wallet',
  pets: 'slacklab.pets',
  checkins: 'slacklab.checkins',
  settings: 'slacklab.settings',
  decor: 'slacklab.decor',
} as const

function read<T>(key: string, fallback: () => T): T {
  try {
    const raw = uni.getStorageSync(key)
    if (raw === '' || raw === null || raw === undefined) return fallback()
    if (typeof raw === 'string') return JSON.parse(raw) as T
    return raw as T
  } catch (_) {
    // 数据损坏：清掉脏数据、重置并提示（规格 §8）
    try { uni.removeStorageSync(key) } catch (_) {}
    uni.showToast({ title: '本地数据异常，已重置', icon: 'none', duration: 2000 })
    return fallback()
  }
}

function write<T>(key: string, value: T): void {
  try {
    uni.setStorageSync(key, JSON.stringify(value))
  } catch (_) {
    uni.showToast({ title: '保存失败，存储空间可能已满', icon: 'none' })
  }
}

function defaultWallet(): Wallet {
  return { balance: 0, todayEarned: 0, totalEarned: 0, lastEarnDate: dateKey() }
}

function defaultSettings(): Settings {
  return { lastOpenDate: dateKey(), dataResetNotice: false }
}

export const storage = {
  readUser: () => {
    const raw = read<any>(KEYS.user, () => null)
    if (!raw) return null
    // 已是新格式则直接返回；否则迁移并回写。
    if (raw.activePet && Array.isArray(raw.ownedPets)) return raw as UserProfile
    const migrated = migrateUser(raw)
    write(KEYS.user, migrated)
    return migrated
  },
  writeUser: (v: UserProfile) => write(KEYS.user, v),

  readWallet: () => read<Wallet>(KEYS.wallet, defaultWallet),
  writeWallet: (v: Wallet) => write(KEYS.wallet, v),

  readPets: () => {
    const raw = read<any>(KEYS.pets, emptyPets)
    const keys = Object.keys(raw)
    if (keys.includes('cat') || keys.includes('dog')) {
      const migrated = migratePets(raw)
      write(KEYS.pets, migrated)
      return migrated
    }
    return raw as Record<string, Pet>
  },
  writePets: (v: Record<string, Pet>) => write(KEYS.pets, v),

  readCheckins: () => read<CheckInRecord[]>(KEYS.checkins, () => []),
  writeCheckins: (v: CheckInRecord[]) => write(KEYS.checkins, v),

  readSettings: () => read<Settings>(KEYS.settings, defaultSettings),
  writeSettings: (v: Settings) => write(KEYS.settings, v),

  readDecor: () => read<DecorState>(KEYS.decor, () => ({
    owned: [], equipped: { floor: null, corner: null, wall: null },
  })),
  writeDecor: (v: DecorState) => write(KEYS.decor, v),

  clearAll() {
    Object.values(KEYS).forEach((k) => {
      try { uni.removeStorageSync(k) } catch (_) {}
    })
  },
}
