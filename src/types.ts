// 开发规格 §2 数据模型（保持字段完整，后续加计时验证不用改结构）

export type PetSpecies = 'cat' | 'dog'
export type BreedRarity = 'common' | 'rare' | 'epic'
export type UnlockType = 'free' | 'buy' | 'streak' | 'achievement'
export type VerifyType = 'light' | 'timer' // MVP 只做这两档，photo 预留
export type DateKey = string // 'YYYY-MM-DD'
export type Tone = 'coral' | 'mint' | 'blue' | 'lemon'

export type BehaviorIcon =
  | 'water' | 'stretch' | 'window' | 'breathe'
  | 'tidy' | 'walk' | 'tea' | 'pet'

export interface UserProfile {
  id: string
  nickname: string
  activePet: string // 当前激活的品种 id
  ownedPets: string[] // 已拥有的品种 id 列表（解锁/购买后加入）
  createdAt: number
}

export interface Wallet {
  balance: number
  todayEarned: number
  totalEarned: number
  lastEarnDate: DateKey
}

export interface CheckInRecord {
  id: string
  itemId: string
  kind: 'behavior' | 'toy'
  date: DateKey
  startedAt: number // 预留：验证用，MVP 可等于 completedAt
  completedAt: number
  coinEarned: number
  verifyType: VerifyType
}

// 单只宠物的养成状态，按品种 id 独立保存；每个品种解锁后都从 1 级开始养。
export interface Pet {
  breed: string // 品种 id
  name: string
  level: number // 1-9
  exp: number // 累计观察分钟
  satiety: number
  mood: number
  bond: number
  cleanliness: number
  lastDecayAt: number // 属性衰减基准时间
}

export interface BehaviorItem {
  id: string
  name: string
  enLabel: string
  durationMin: number
  coin: number
  verifyType: VerifyType
  cooldownMin: number
  dailyLimit: number
  desc: string
  icon: BehaviorIcon
  tone: Tone
}

export interface ToyItem {
  id: string
  name: string
  enLabel: string
  durationMin: number
  coin: number
  engine: 'snake' | 'sokoban' | 'minesweeper' | 'solitaire' | 'tetris' | 'mahjong'
  desc: string
  tone: Tone
  available: boolean // 是否可进入游戏
}

export interface Settings {
  lastOpenDate: DateKey
  dataResetNotice: boolean
}

// 装扮物件：购买后拥有，装备到对应 slot 后在小窝场景显示。
export type DecorSlot = 'floor' | 'corner' | 'wall'
export interface DecorItem {
  id: string
  name: string
  enLabel: string
  price: number
  slot: DecorSlot
  tone: Tone
  desc: string
  uri: string // 内联 SVG data URI
}

// 装扮状态：已拥有 id 列表 + 各 slot 当前装备的 id。
export interface DecorState {
  owned: string[]
  equipped: Record<DecorSlot, string | null>
}

// 物种级配置：等级名、阈值、互动台词在同一物种下共享（猫一套、狗一套）。
export interface SpeciesDef {
  species: PetSpecies
  speciesName: string
  levelNames: string[]
  levelMinutes: number[]
  lines: string[]
}

// 单个品种（如 大橘、奶牛猫）。同一物种可有多个品种，形象/获取方式不同。
export interface BreedDef {
  id: string
  species: PetSpecies
  name: string
  rarity: BreedRarity
  price: number // 猫币价，0 = 免费
  unlockType: UnlockType
  unlockTarget?: number // streak 天数 / achievement 目标值
  desc: string
  asset: string // 静态资源路径（jpg/png），供 <image> 引用
  hidden?: boolean // 不在图鉴/商店展示（仅用于旧数据迁移的占位品种）
}
