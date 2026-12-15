import type { BehaviorIcon, PetSpecies } from '@/types'

// 所有插画 / 图标都是内联 SVG 字符串，由 AppIcon 转成 data URI 交给 <image> 渲染。
const NS = 'xmlns="http://www.w3.org/2000/svg"'

/* ---------------- Q 版宠物 ---------------- */

export function catSvg(sleepy = false): string {
  const eyes = sleepy
    ? `<path d="M71 91 q7 -6 14 0 M115 91 q7 -6 14 0" stroke="#2B2D42" stroke-width="3" fill="none" stroke-linecap="round"/>`
    : `<circle cx="78" cy="90" r="7" fill="#2B2D42"/><circle cx="122" cy="90" r="7" fill="#2B2D42"/><circle cx="80" cy="87" r="2.5" fill="#fff"/><circle cx="124" cy="87" r="2.5" fill="#fff"/>`
  return `<svg ${NS} viewBox="0 0 200 200">
<path d="M150 158 q38 -6 26 -42" stroke="#FF8F7A" stroke-width="14" fill="none" stroke-linecap="round"/>
<ellipse cx="100" cy="156" rx="56" ry="40" fill="#FFB4A2"/>
<path d="M52 72 L44 30 L84 54 Z" fill="#FF8F7A"/>
<path d="M148 72 L156 30 L116 54 Z" fill="#FF8F7A"/>
<path d="M58 64 L53 42 L73 55 Z" fill="#FFD8CB"/>
<path d="M142 64 L147 42 L127 55 Z" fill="#FFD8CB"/>
<circle cx="100" cy="92" r="58" fill="#FFC7B8"/>
${eyes}
<ellipse cx="60" cy="104" rx="11" ry="6" fill="#FF8F7A" opacity=".55"/>
<ellipse cx="140" cy="104" rx="11" ry="6" fill="#FF8F7A" opacity=".55"/>
<polygon points="95,101 105,101 100,106" fill="#2B2D42"/>
<path d="M100 106 q-6 8 -12 1 M100 106 q6 8 12 1" stroke="#2B2D42" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<path d="M46 100 l-14 -3 M46 106 l-14 3 M154 100 l14 -3 M154 106 l14 3" stroke="#C98A7A" stroke-width="2" stroke-linecap="round"/>
</svg>`
}

export function dogSvg(sleepy = false): string {
  const eyes = sleepy
    ? `<path d="M71 89 q7 -6 14 0 M115 89 q7 -6 14 0" stroke="#2B2D42" stroke-width="3" fill="none" stroke-linecap="round"/>`
    : `<circle cx="78" cy="88" r="7" fill="#2B2D42"/><circle cx="122" cy="88" r="7" fill="#2B2D42"/><circle cx="80" cy="85" r="2.5" fill="#fff"/><circle cx="124" cy="85" r="2.5" fill="#fff"/>`
  return `<svg ${NS} viewBox="0 0 200 200">
<path d="M150 158 q38 -6 26 -42" stroke="#2BB3A5" stroke-width="14" fill="none" stroke-linecap="round"/>
<ellipse cx="100" cy="156" rx="56" ry="40" fill="#8FE0D5"/>
<ellipse cx="52" cy="88" rx="20" ry="34" fill="#2BB3A5" transform="rotate(-16 52 88)"/>
<ellipse cx="148" cy="88" rx="20" ry="34" fill="#2BB3A5" transform="rotate(16 148 88)"/>
<ellipse cx="52" cy="90" rx="11" ry="22" fill="#7FD8CB" transform="rotate(-16 52 90)"/>
<ellipse cx="148" cy="90" rx="11" ry="22" fill="#7FD8CB" transform="rotate(16 148 90)"/>
<circle cx="100" cy="92" r="58" fill="#C8F2EE"/>
${eyes}
<ellipse cx="58" cy="104" rx="11" ry="6" fill="#FF9A8A" opacity=".55"/>
<ellipse cx="142" cy="104" rx="11" ry="6" fill="#FF9A8A" opacity=".55"/>
<ellipse cx="100" cy="104" rx="11" ry="8" fill="#2B2D42"/>
<path d="M100 112 q-8 10 -16 2 M100 112 q8 10 16 2" stroke="#2B2D42" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<path d="M95 120 q5 12 10 0 z" fill="#FF6B6B"/>
</svg>`
}

export function petThumbSvg(type: PetSpecies): string {
  if (type === 'cat') {
    return `<svg ${NS} viewBox="0 0 60 60">
<path d="M20 38 L16 12 L36 28 Z" fill="#FF8F7A"/>
<path d="M40 38 L44 12 L24 28 Z" fill="#FF8F7A"/>
<circle cx="30" cy="38" r="19" fill="#FFC7B8"/>
<circle cx="23" cy="36" r="3" fill="#2B2D42"/><circle cx="37" cy="36" r="3" fill="#2B2D42"/>
<ellipse cx="17" cy="43" rx="4" ry="2.5" fill="#FF8F7A" opacity=".6"/>
<ellipse cx="43" cy="43" rx="4" ry="2.5" fill="#FF8F7A" opacity=".6"/>
<polygon points="28,42 32,42 30,45" fill="#2B2D42"/>
</svg>`
  }
  return `<svg ${NS} viewBox="0 0 60 60">
<ellipse cx="18" cy="36" rx="8" ry="15" fill="#3FCFC0" transform="rotate(-20 18 36)"/>
<ellipse cx="42" cy="36" rx="8" ry="15" fill="#3FCFC0" transform="rotate(20 42 36)"/>
<circle cx="30" cy="36" r="19" fill="#C8F2EE"/>
<circle cx="23" cy="34" r="3" fill="#2B2D42"/><circle cx="37" cy="34" r="3" fill="#2B2D42"/>
<ellipse cx="30" cy="43" rx="4" ry="3" fill="#2B2D42"/>
</svg>`
}

/* ---------------- 行为图标 ---------------- */

const BEHAVIOR_ICONS: Record<BehaviorIcon, string> = {
  water: `<rect x="18" y="12" width="24" height="34" rx="4" fill="#8FD8F0" stroke="#2B2D42" stroke-width="2"/><path d="M23 26 q7 7 14 0" stroke="#fff" fill="none" stroke-width="3"/>`,
  stretch: `<circle cx="30" cy="30" r="18" fill="none" stroke="#3FCFC0" stroke-width="5" stroke-dasharray="80 40" transform="rotate(-40 30 30)"/><path d="M30 12 v8 M30 40 v8 M12 30 h8 M40 30 h8" stroke="#3FCFC0" stroke-width="3"/>`,
  window: `<rect x="12" y="14" width="36" height="26" rx="3" fill="#D6ECF5" stroke="#2B2D42" stroke-width="2"/><path d="M18 46 h24" stroke="#B0B8CC" stroke-width="3"/><circle cx="30" cy="27" r="6" fill="#FFE066"/>`,
  breathe: `<circle cx="30" cy="30" r="17" fill="#FFE066" stroke="#2B2D42" stroke-width="2"/><path d="M22 25 q8 6 16 0 M22 35 q8 6 16 0" stroke="#fff" stroke-width="2.5" fill="none"/>`,
  tidy: `<rect x="10" y="40" width="40" height="5" fill="#B0B8CC"/><path d="M18 40 v-12 M30 40 v-18 M42 40 v-9" stroke="#FF9A8A" stroke-width="5" stroke-linecap="round"/><rect x="14" y="16" width="8" height="11" fill="#FFE066" stroke="#2B2D42" stroke-width="1.5"/>`,
  walk: `<circle cx="30" cy="13" r="5" fill="#3FCFC0"/><path d="M30 20 v13 M30 24 l-9 7 M30 24 l9 7 M30 33 l-7 13 M30 33 l7 13" stroke="#2BB3A5" stroke-width="4" stroke-linecap="round" fill="none"/>`,
  tea: `<path d="M16 20 h25 v15 a10 10 0 0 1 -10 10 h-5 a10 10 0 0 1 -10 -10 z" fill="#C8F2EE" stroke="#2B2D42" stroke-width="2"/><path d="M41 24 q8 0 8 7 q0 7 -8 7" fill="none" stroke="#2B2D42" stroke-width="2"/><path d="M23 15 q3 -5 0 -9 M31 15 q3 -5 0 -9" stroke="#B0B8CC" stroke-width="2" fill="none"/>`,
  pet: `<ellipse cx="30" cy="39" rx="11" ry="9" fill="#FFB4A2"/><circle cx="18" cy="27" r="4" fill="#FFB4A2"/><circle cx="27" cy="20" r="4" fill="#FFB4A2"/><circle cx="37" cy="20" r="4" fill="#FFB4A2"/><circle cx="45" cy="27" r="4" fill="#FFB4A2"/>`,
}

export function behaviorSvg(icon: BehaviorIcon): string {
  return `<svg ${NS} viewBox="0 0 60 60">${BEHAVIOR_ICONS[icon]}</svg>`
}

/* ---------------- 玩具图标 ---------------- */

const TOY_ICONS: Record<string, string> = {
  snake: `<rect x="8" y="8" width="44" height="44" rx="4" fill="none" stroke="#2B2D42" stroke-width="2"/><rect x="14" y="8" width="8" height="8" fill="#3FCFC0"/><rect x="22" y="16" width="8" height="8" fill="#3FCFC0"/><rect x="30" y="24" width="8" height="8" fill="#3FCFC0"/><rect x="38" y="32" width="8" height="8" fill="#3FCFC0"/><circle cx="46" cy="46" r="4" fill="#FF6B6B"/>`,
  sokoban: `<rect x="14" y="16" width="14" height="30" fill="#8FA0B8"/><rect x="16" y="18" width="10" height="9" fill="#B0BECE"/><rect x="16" y="28" width="10" height="8" fill="#B0BECE"/><rect x="16" y="37" width="10" height="8" fill="#B0BECE"/><circle cx="42" cy="40" r="5" fill="#FF6B6B"/><path d="M38 22 h8 v8 h-8 z" fill="#FFE066"/>`,
  minesweeper: `<rect x="10" y="10" width="40" height="40" rx="3" fill="#fff" stroke="#2B2D42" stroke-width="2"/><rect x="16" y="16" width="10" height="10" fill="#FFE066"/><circle cx="42" cy="40" r="5" fill="#FF6B6B"/><path d="M26 26 l8 8 M34 26 l-8 8" stroke="#FF6B6B" stroke-width="2"/>`,
  solitaire: `<rect x="10" y="18" width="18" height="26" rx="3" fill="#fff" stroke="#2B2D42" stroke-width="2"/><rect x="20" y="14" width="18" height="26" rx="3" fill="#fff" stroke="#2B2D42" stroke-width="2"/><rect x="30" y="10" width="18" height="26" rx="3" fill="#fff" stroke="#2B2D42" stroke-width="2"/><path d="M39 18 l3 4 -3 4 -3 -4 z" fill="#FF6B6B"/>`,
  tetris: `<rect x="18" y="10" width="24" height="7" fill="#FF6B6B"/><rect x="22" y="17" width="16" height="9" fill="#FF9A8A"/><rect x="25" y="26" width="10" height="9" fill="#FFB4A2"/><rect x="14" y="42" width="32" height="8" fill="#4A5CFF"/><rect x="14" y="34" width="14" height="8" fill="#3FCFC0"/>`,
  mahjong: `<rect x="8" y="12" width="13" height="19" rx="2" fill="#fff" stroke="#2B2D42" stroke-width="2"/><rect x="23" y="12" width="13" height="19" rx="2" fill="#fff" stroke="#2B2D42" stroke-width="2"/><rect x="38" y="12" width="13" height="19" rx="2" fill="#fff" stroke="#2B2D42" stroke-width="2"/><text x="14.5" y="26" font-size="13" fill="#FF6B6B" font-weight="bold" text-anchor="middle">发</text><text x="29.5" y="26" font-size="13" fill="#FF6B6B" font-weight="bold" text-anchor="middle">中</text><text x="44.5" y="26" font-size="13" fill="#FF6B6B" font-weight="bold" text-anchor="middle">九</text><rect x="10" y="40" width="40" height="9" rx="2" fill="#3FCFC0"/>`,
}

export function toySvg(id: string): string {
  return `<svg ${NS} viewBox="0 0 60 60">${TOY_ICONS[id] ?? TOY_ICONS.snake}</svg>`
}

/* ---------------- TabBar 图标 ---------------- */

const TAB_PATHS = [
  `<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>`,
  `<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="COLOR"/><circle cx="8" cy="12" r="2" fill="COLOR"/>`,
  `<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M8 9h.01M16 9h.01M8 15h8"/>`,
  `<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"/>`,
  `<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a8 8 0 0 1 16 0v1"/>`,
]

export function tabSvg(index: number, active: boolean): string {
  const c = active ? '#4A5CFF' : '#7A8098'
  const body = (TAB_PATHS[index] ?? TAB_PATHS[0]).replace(/COLOR/g, c)
  return `<svg ${NS} viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`
}

/* ---------------- 小窝互动图标 ---------------- */

const ACTION_ICONS: Record<string, string> = {
  feed: `<path d="M6 18 h20 l-3 9 h-14 z" fill="#FFE066" stroke="#2B2D42" stroke-width="1.5"/><circle cx="16" cy="13" r="6" fill="#FFB4A2" stroke="#2B2D42" stroke-width="1.5"/>`,
  play: `<circle cx="16" cy="16" r="9" fill="#FFB4A2" stroke="#2B2D42" stroke-width="1.5"/><path d="M11 14 h2 M19 14 h2 M13 20 q3 3 6 0" stroke="#fff" stroke-width="1.5" fill="none"/>`,
  bath: `<circle cx="16" cy="18" r="8" fill="#8FD8F0" stroke="#2B2D42" stroke-width="1.5"/><path d="M10 10 q6 -6 12 0" stroke="#2B2D42" stroke-width="1.5" fill="none"/>`,
  touch: `<path d="M16 26 s-9 -6 -9 -13 a5 5 0 0 1 9 -3 a5 5 0 0 1 9 3 c0 7 -9 13 -9 13" fill="#FF6B6B"/>`,
}

export function actionSvg(action: string): string {
  return `<svg ${NS} viewBox="0 0 32 32">${ACTION_ICONS[action] ?? ACTION_ICONS.touch}</svg>`
}

/* ---------------- 装扮物件 ---------------- */

const DECOR_ICONS: Record<string, string> = {
  carpet: `<ellipse cx="30" cy="42" rx="24" ry="12" fill="#FF9A8A"/><ellipse cx="30" cy="42" rx="19" ry="9" fill="#FFC7B8"/><ellipse cx="30" cy="42" rx="10" ry="5" fill="#FFE0D8"/>`,
  plant: `<path d="M22 46 h16 l-2 -12 h-12 z" fill="#E85050"/><path d="M30 34 q-14 -6 -10 -20 q12 2 10 20" fill="#3FCFC0"/><path d="M30 34 q14 -6 10 -20 q-12 2 -10 20" fill="#2BB3A5"/><path d="M30 34 v-16" stroke="#1F9C90" stroke-width="2"/>`,
  lamp: `<path d="M30 8 l-12 16 h24 z" fill="#FFE066" stroke="#2B2D42" stroke-width="1.5"/><path d="M30 24 v20 M20 46 h20" stroke="#2B2D42" stroke-width="2.5" stroke-linecap="round"/><circle cx="30" cy="27" r="3" fill="#FF9A8A"/>`,
  fishbowl: `<path d="M14 30 a16 16 0 0 0 32 0 z" fill="#8FD8F0" stroke="#2B2D42" stroke-width="1.5"/><path d="M12 30 h36" stroke="#2B2D42" stroke-width="2"/><path d="M30 34 q6 -5 12 0 q-6 5 -12 0 z" fill="#FF9A8A"/><circle cx="26" cy="34" r="1.5" fill="#2B2D42"/>`,
  poster: `<rect x="16" y="8" width="28" height="38" rx="2" fill="#fff" stroke="#2B2D42" stroke-width="1.5"/><circle cx="30" cy="24" r="8" fill="#FFE066"/><path d="M20 38 q10 -8 20 0" stroke="#9B7BFF" stroke-width="3" fill="none"/>`,
  cushion: `<rect x="12" y="18" width="36" height="28" rx="8" fill="#9B7BFF" stroke="#2B2D42" stroke-width="1.5"/><path d="M12 26 q18 -10 36 0 M12 38 q18 10 36 0" stroke="#7D5CE0" stroke-width="1.5" fill="none"/>`,
  stringlights: `<path d="M6 18 q12 16 24 0 q12 -16 24 0" stroke="#2B2D42" stroke-width="1.5" fill="none"/><circle cx="12" cy="22" r="3" fill="#FFE066"/><circle cx="24" cy="22" r="3" fill="#FF6B6B"/><circle cx="36" cy="22" r="3" fill="#3FCFC0"/><circle cx="48" cy="22" r="3" fill="#9B7BFF"/>`,
  nameplate: `<rect x="8" y="20" width="44" height="20" rx="4" fill="#FFC7B8" stroke="#2B2D42" stroke-width="1.5"/><path d="M16 30 h28" stroke="#E85050" stroke-width="3" stroke-linecap="round"/><path d="M30 12 v6" stroke="#2B2D42" stroke-width="1.5"/>`,
}

export function decorSvg(id: string): string {
  return `<svg ${NS} viewBox="0 0 60 60">${DECOR_ICONS[id] ?? DECOR_ICONS.carpet}</svg>`
}

/* ---------------- 空态插画 ---------------- */

export const emptySvg = `<svg ${NS} viewBox="0 0 120 120">
<circle cx="60" cy="60" r="52" fill="#EDEFF6"/>
<path d="M40 50 L36 28 L56 40 Z" fill="#C7CDDB"/><path d="M80 50 L84 28 L64 40 Z" fill="#C7CDDB"/>
<circle cx="60" cy="60" r="38" fill="#DDE2EE"/>
<circle cx="48" cy="58" r="4" fill="#AAB2C6"/><circle cx="72" cy="58" r="4" fill="#AAB2C6"/>
<path d="M54 72 q6 5 12 0" stroke="#AAB2C6" stroke-width="2.5" fill="none" stroke-linecap="round"/>
</svg>`
