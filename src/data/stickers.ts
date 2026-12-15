import type { CheckInRecord } from '@/types'

// 每周摸鱼贴纸定义（样本档案页 / 贴纸墙共用，单一数据源）。
// id 为对应行为 id；'__toy' 是玩具箱贴纸的特殊标记，命中任意 toy 记录。
export interface StickerDef {
  label: string
  emoji: string
  ids: string[]
}

export const stickerDefs: StickerDef[] = [
  { label: '喝水', emoji: '💧', ids: ['hydrate'] },
  { label: '活动', emoji: '🚶', ids: ['walk'] },
  { label: '收纳', emoji: '🧹', ids: ['tidy'] },
  { label: '呼吸', emoji: '😮‍💨', ids: ['breathe'] },
  { label: '远望', emoji: '🪟', ids: ['window'] },
  { label: '茶歇', emoji: '🍵', ids: ['tea'] },
  { label: '社交', emoji: '💬', ids: ['stretch', 'pet'] },
  { label: '玩具箱', emoji: '🎮', ids: ['__toy'] },
]

// 判断本周记录是否收集到某张贴纸。
export function stickerGot(def: StickerDef, records: CheckInRecord[]): boolean {
  return records.some((r) => def.ids.includes(r.itemId) || (def.ids[0] === '__toy' && r.kind === 'toy'))
}
