// 云同步预留接口（空实现）。
// 后续接微信云开发时，只需在这里实现 pull/push，并由各 store 在合适的时机调用。
export interface SyncAdapter {
  pull(): Promise<void>
  push(): Promise<void>
}

export const sync: SyncAdapter = {
  async pull() { /* MVP：纯本地存储，无网络请求 */ },
  async push() { /* MVP：纯本地存储，无网络请求 */ },
}
