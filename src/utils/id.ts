export function uuid(): string {
  try {
    const c = globalThis.crypto as Crypto & { randomUUID?: () => string } | undefined
    if (c?.randomUUID) return c.randomUUID()
  } catch (_) { /* 小程序环境降级 */ }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (ch) => {
    const r = Math.random() * 16 | 0
    const v = ch === 'x' ? r : (r & 0x3 | 0x8)
    return v.toString(16)
  })
}
