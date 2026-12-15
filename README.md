# 摸鱼研究所 (Slack Lab)

把八分钟的摸鱼，养成一只猫。

一个基于 uni-app 的跨端小应用：用真实行为打卡攒猫币，用来养宠、解锁图鉴、玩玩具箱小游戏。

## 技术栈

- uni-app (Vue 3) + Vite + TypeScript
- Pinia 状态管理
- 纯本地存储（localStorage / uni.setStorageSync），无后端
- SVG 内联渲染，零图片/图标库依赖

## 开发

```bash
pnpm install

# H5
pnpm dev:h5
pnpm build:h5

# 微信小程序
pnpm dev:mp-weixin
pnpm build:mp-weixin
```

本机可用 `npx pnpm@10.33.0` 代替全局 pnpm。

## 三端运行说明

- **H5 / PWA**：`pnpm build:h5` 后把 `dist/build/h5` 部署到静态托管（已配置 PWA manifest、图标与全屏 meta）
- **微信小程序**：微信开发者工具导入 `dist/build/mp-weixin`，需在 `src/manifest.json` 填真实 appid
- **App（Android / iOS）**：本项目为 Vite CLI 工程，命令行仅产出 App 资源包（`pnpm` 无 build:app）；打 APK/IPA 需用 HBuilderX 打开项目，登录 DCloud 账号后走「发行 → 原生App-云打包」。Android 包名与 iOS Bundle ID 已配置为 `com.slacklab.moyu`。
