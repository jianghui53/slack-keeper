import type { DateKey } from '@/types'

export function dateKey(input: Date | number = Date.now()): DateKey {
  const d = typeof input === 'number' ? new Date(input) : input
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function now(): number {
  return Date.now()
}

export function formatMin(min: number): string {
  if (min < 60) return `${min} 分钟`
  const h = Math.floor(min / 60)
  const m = min % 60
  return m ? `${h} 小时 ${m} 分` : `${h} 小时`
}

export function formatClock(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function minutesBetween(from: number, to: number): number {
  return Math.max(0, Math.floor((to - from) / 60000))
}

// 本周一到今天的 DateKey 数组（用于报告页柱状图）
export function weekKeys(today: number = Date.now()): DateKey[] {
  const d = new Date(today)
  const day = d.getDay() || 7 // 周一=1 … 周日=7
  const monday = new Date(d.getFullYear(), d.getMonth(), d.getDate() - day + 1)
  const keys: DateKey[] = []
  for (let i = 0; i < day; i++) {
    const cur = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i)
    keys.push(dateKey(cur))
  }
  return keys
}
