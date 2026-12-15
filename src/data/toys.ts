import type { ToyItem } from '@/types'

// 6 款全部可玩
export const toys: ToyItem[] = [
  {
    id: 'snake', name: '贪吃蛇', enLabel: 'GROW / 童年', durationMin: 3, coin: 5,
    engine: 'snake', desc: '童年感很强，追求高分很容易再来一局。', tone: 'mint', available: true,
  },
  {
    id: 'sokoban', name: '推箱子', enLabel: 'PUSH / 动脑', durationMin: 6, coin: 5,
    engine: 'sokoban', desc: '规则简单，关卡解法有挑战。', tone: 'blue', available: true,
  },
  {
    id: 'minesweeper', name: '扫雷', enLabel: 'DEDUCE / 推理', durationMin: 5, coin: 5,
    engine: 'minesweeper', desc: '每一步都有推理感，揭开棋盘很满足。', tone: 'lemon', available: true,
  },
  {
    id: 'solitaire', name: '纸牌接龙', enLabel: 'PLAY / 经典', durationMin: 10, coin: 5,
    engine: 'solitaire', desc: '经典耐玩，一步一步推进。', tone: 'coral', available: true,
  },
  {
    id: 'tetris', name: '俄罗斯方块', enLabel: 'STACK / 手感', durationMin: 8, coin: 5,
    engine: 'tetris', desc: '越玩越顺手，冲个自己的纪录。', tone: 'mint', available: true,
  },
  {
    id: 'mahjong', name: '麻将消除', enLabel: 'COLLECT / 收集', durationMin: 6, coin: 5,
    engine: 'mahjong', desc: '三张一收，牌槽不爆就赢。', tone: 'blue', available: true,
  },
]

export const toyMap: Record<string, ToyItem> = toys.reduce((acc, item) => {
  acc[item.id] = item
  return acc
}, {} as Record<string, ToyItem>)
