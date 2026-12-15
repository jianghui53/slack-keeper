// 猫币经济硬顶（设计文档 §4 / MVP 规格 §4）
export const DAILY_CAP = 300
export const TOY_DAILY_CAP = 30

/**
 * 计算本次实际入账：日币达上限后仍可打卡，但发 0 币。
 * @param requested 名义猫币
 * @param todayEarned 今日已入账
 * @param cap 上限（行为 300 / 玩具 30）
 */
export function computeEarn(requested: number, todayEarned: number, cap: number = DAILY_CAP): number {
  if (todayEarned >= cap) return 0
  return Math.max(0, Math.min(requested, cap - todayEarned))
}
