import type { BehaviorItem } from '@/types'

// MVP 8 项现实行为：短时长 light（1 秒反馈），长时长 timer（可锁屏计时）
export const behaviors: BehaviorItem[] = [
  {
    id: 'hydrate', name: '喝口水', enLabel: 'HYDRATE', durationMin: 1, coin: 5,
    verifyType: 'light', cooldownMin: 1, dailyLimit: 12,
    desc: '咕咚一口，续命成功。', icon: 'water', tone: 'coral',
  },
  {
    id: 'stretch', name: '伸个懒腰', enLabel: 'STRETCH', durationMin: 1, coin: 5,
    verifyType: 'light', cooldownMin: 1, dailyLimit: 12,
    desc: '把僵硬的肩颈还给自己。', icon: 'stretch', tone: 'mint',
  },
  {
    id: 'window', name: '看看窗外', enLabel: 'WINDOW', durationMin: 2, coin: 10,
    verifyType: 'light', cooldownMin: 2, dailyLimit: 8,
    desc: '远眺 20 尺，眼睛谢谢你。', icon: 'window', tone: 'blue',
  },
  {
    id: 'breathe', name: '深呼吸', enLabel: 'BREATHE', durationMin: 2, coin: 10,
    verifyType: 'light', cooldownMin: 2, dailyLimit: 8,
    desc: '吸气—屏住—呼气，跟着做。', icon: 'breathe', tone: 'lemon',
  },
  {
    id: 'tidy', name: '收拾工位', enLabel: 'TIDY', durationMin: 5, coin: 25,
    verifyType: 'timer', cooldownMin: 5, dailyLimit: 4,
    desc: '桌面清爽，脑子也清爽。', icon: 'tidy', tone: 'coral',
  },
  {
    id: 'walk', name: '起身走走', enLabel: 'WALK', durationMin: 5, coin: 25,
    verifyType: 'timer', cooldownMin: 5, dailyLimit: 4,
    desc: '离开椅子，地球转了一圈。', icon: 'walk', tone: 'mint',
  },
  {
    id: 'tea', name: '去趟茶水间', enLabel: 'TEA BREAK', durationMin: 5, coin: 25,
    verifyType: 'timer', cooldownMin: 5, dailyLimit: 4,
    desc: '顺便给动物们带点吃的。', icon: 'tea', tone: 'blue',
  },
  {
    id: 'pet', name: '摸摸宠物', enLabel: 'PET', durationMin: 1, coin: 5,
    verifyType: 'light', cooldownMin: 1, dailyLimit: 12,
    desc: '撸猫一分钟，烦恼少一半。', icon: 'pet', tone: 'lemon',
  },
]

export const behaviorMap: Record<string, BehaviorItem> = behaviors.reduce((acc, item) => {
  acc[item.id] = item
  return acc
}, {} as Record<string, BehaviorItem>)

// 今日页快速观察三项
export const quickBehaviorIds = ['hydrate', 'walk', 'tidy']
