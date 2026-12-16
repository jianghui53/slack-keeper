import type { BehaviorItem } from '@/types'

// MVP 8 项现实行为：短时长 light（1 秒反馈），长时长 timer（可锁屏计时）
export const behaviors: BehaviorItem[] = [
  {
    id: 'hydrate', name: '续命一口', enLabel: 'SIP', durationMin: 1, coin: 5,
    verifyType: 'light', cooldownMin: 1, dailyLimit: 12,
    desc: '水是生命之源，也是摸鱼的借口。', icon: 'water', tone: 'coral',
  },
  {
    id: 'stretch', name: '开机自检', enLabel: 'BOOT', durationMin: 1, coin: 5,
    verifyType: 'light', cooldownMin: 1, dailyLimit: 12,
    desc: '活动一下关节，确认本人还活着。', icon: 'stretch', tone: 'mint',
  },
  {
    id: 'window', name: '云考勤', enLabel: 'CLOUD PUNCH', durationMin: 2, coin: 10,
    verifyType: 'light', cooldownMin: 2, dailyLimit: 8,
    desc: '盯云两分钟，算我在岗。', icon: 'window', tone: 'blue',
  },
  {
    id: 'breathe', name: '离线重启', enLabel: 'REBOOT', durationMin: 2, coin: 10,
    verifyType: 'light', cooldownMin: 2, dailyLimit: 8,
    desc: '吸—呼—，把工位的怨气吐出去。', icon: 'breathe', tone: 'lemon',
  },
  {
    id: 'tidy', name: '工位考古', enLabel: 'DESK DIG', durationMin: 5, coin: 25,
    verifyType: 'timer', cooldownMin: 5, dailyLimit: 4,
    desc: '从文件堆里挖出上周的自己。', icon: 'tidy', tone: 'coral',
  },
  {
    id: 'walk', name: '合法离席', enLabel: 'AWAY', durationMin: 5, coin: 25,
    verifyType: 'timer', cooldownMin: 5, dailyLimit: 4,
    desc: '去接水的路上，顺便环游了公司一圈。', icon: 'walk', tone: 'mint',
  },
  {
    id: 'tea', name: '茶水间情报站', enLabel: 'INTEL', durationMin: 5, coin: 25,
    verifyType: 'timer', cooldownMin: 5, dailyLimit: 4,
    desc: '这里才是公司的真实数据中心。', icon: 'tea', tone: 'blue',
  },
  {
    id: 'pet', name: '吸猫充电', enLabel: 'CAT CHARGE', durationMin: 1, coin: 5,
    verifyType: 'light', cooldownMin: 1, dailyLimit: 12,
    desc: '撸一把，电量回到 60%。', icon: 'pet', tone: 'lemon',
  },
]

export const behaviorMap: Record<string, BehaviorItem> = behaviors.reduce((acc, item) => {
  acc[item.id] = item
  return acc
}, {} as Record<string, BehaviorItem>)

// 今日页快速观察三项
export const quickBehaviorIds = ['hydrate', 'walk', 'tidy']
