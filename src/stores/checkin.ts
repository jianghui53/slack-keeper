import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { CheckInRecord, DateKey, VerifyType } from '@/types'
import { storage } from '@/services/storage'
import { uuid } from '@/utils/id'
import { dateKey, now } from '@/utils/time'
import { behaviorMap } from '@/data/behaviors'

export const useCheckinStore = defineStore('checkin', () => {
  const records = ref<CheckInRecord[]>(storage.readCheckins())

  function persist() {
    storage.writeCheckins(records.value)
  }

  function todayRecords(date: DateKey = dateKey()): CheckInRecord[] {
    return records.value.filter((r) => r.date === date)
  }

  function countToday(itemId: string, kind: 'behavior' | 'toy', date: DateKey = dateKey()): number {
    return records.value.filter((r) => r.date === date && r.itemId === itemId && r.kind === kind).length
  }

  function lastOf(itemId: string, kind: 'behavior' | 'toy'): CheckInRecord | undefined {
    return [...records.value].reverse().find((r) => r.itemId === itemId && r.kind === kind)
  }

  // 返回剩余冷却分钟数，0 表示可再来
  function cooldownLeftMin(itemId: string, cooldownMin: number): number {
    const last = lastOf(itemId, 'behavior')
    if (!last) return 0
    const elapsed = (now() - last.completedAt) / 60000
    return elapsed >= cooldownMin ? 0 : Math.ceil(cooldownMin - elapsed)
  }

  function todayToyEarned(date: DateKey = dateKey()): number {
    return todayRecords(date)
      .filter((r) => r.kind === 'toy')
      .reduce((sum, r) => sum + r.coinEarned, 0)
  }

  function add(payload: {
    itemId: string
    kind: 'behavior' | 'toy'
    coinEarned: number
    verifyType: VerifyType
    startedAt?: number
    completedAt?: number
  }): CheckInRecord {
    const completedAt = payload.completedAt ?? now()
    const record: CheckInRecord = {
      id: uuid(),
      itemId: payload.itemId,
      kind: payload.kind,
      date: dateKey(completedAt),
      startedAt: payload.startedAt ?? completedAt,
      completedAt,
      coinEarned: payload.coinEarned,
      verifyType: payload.verifyType,
    }
    records.value.push(record)
    persist()
    return record
  }

  function todayStats(date: DateKey = dateKey()) {
    const list = todayRecords(date)
    const behaviors = list.filter((r) => r.kind === 'behavior')
    const toys = list.filter((r) => r.kind === 'toy')
    return {
      minutes: behaviors.reduce((sum, r) => sum + (behaviorMap[r.itemId]?.durationMin ?? 0), 0),
      count: behaviors.length,
      coin: list.reduce((sum, r) => sum + r.coinEarned, 0),
      toyCount: toys.length,
    }
  }

  function minutesByDate(date: DateKey): number {
    return todayRecords(date)
      .filter((r) => r.kind === 'behavior')
      .reduce((sum, r) => sum + (behaviorMap[r.itemId]?.durationMin ?? 0), 0)
  }

  function clear() {
    records.value = []
    persist()
  }

  return {
    records, todayRecords, countToday, cooldownLeftMin, todayToyEarned,
    add, todayStats, minutesByDate, clear,
  }
})
