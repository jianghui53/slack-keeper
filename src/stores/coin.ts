import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { Wallet } from '@/types'
import { storage } from '@/services/storage'
import { dateKey } from '@/utils/time'
import { computeEarn, DAILY_CAP } from '@/utils/coin'

export const useCoinStore = defineStore('coin', () => {
  const wallet = ref<Wallet>(storage.readWallet())
  const balance = computed(() => wallet.value.balance)
  const todayEarned = computed(() => wallet.value.todayEarned)
  const totalEarned = computed(() => wallet.value.totalEarned)

  function persist() {
    storage.writeWallet(wallet.value)
  }

  // 跨天重置今日入账（不做断签惩罚）
  function ensureToday() {
    const t = dateKey()
    if (wallet.value.lastEarnDate !== t) {
      wallet.value.lastEarnDate = t
      wallet.value.todayEarned = 0
      persist()
    }
  }

  /**
   * 入账。全局日上限 300 始终生效；cap/capUsed 用于玩具箱独立的每日 30 上限。
   * @returns 实际入账数（达上限时为 0）
   */
  function earn(requested: number, cap: number = DAILY_CAP, capUsed?: number): number {
    ensureToday()
    const globalActual = computeEarn(requested, wallet.value.todayEarned, DAILY_CAP)
    const used = capUsed ?? wallet.value.todayEarned
    const actual = Math.min(globalActual, computeEarn(globalActual, used, cap))
    if (actual > 0) {
      wallet.value.balance += actual
      wallet.value.todayEarned += actual
      wallet.value.totalEarned += actual
      persist()
    }
    return actual
  }

  // 支出：余额不足返回 false，由调用方弹 toast，不扣币
  function spend(amount: number): boolean {
    if (wallet.value.balance < amount) return false
    wallet.value.balance -= amount
    persist()
    return true
  }

  function reset() {
    wallet.value = { balance: 0, todayEarned: 0, totalEarned: 0, lastEarnDate: dateKey() }
    persist()
  }

  return { wallet, balance, todayEarned, totalEarned, ensureToday, earn, spend, reset }
})
