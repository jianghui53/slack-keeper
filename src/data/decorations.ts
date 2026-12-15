import type { DecorItem } from '@/types'
import { decorSvg } from './svgs'
import { svgToUri } from '@/utils/svg'

// 装扮小窝的装饰物件。MVP 用内联 SVG，未来换真实素材只需替换 uri。
// slot 表示装扮在小窝场景中的挂载位置；同一 slot 同时只能装备一件。
const raw: Omit<DecorItem, 'uri'>[] = [
  { id: 'carpet', name: '绒绒地毯', enLabel: 'CARPET', price: 60, slot: 'floor', tone: 'coral', desc: '脚感软乎乎，一眼就想踩上去。' },
  { id: 'plant', name: '桌面绿植', enLabel: 'PLANT', price: 80, slot: 'corner', tone: 'mint', desc: '假装很会养植物，其实它比你还耐活。' },
  { id: 'lamp', name: '暖光台灯', enLabel: 'LAMP', price: 120, slot: 'corner', tone: 'lemon', desc: '深夜加班感拉满，氛围担当。' },
  { id: 'fishbowl', name: '摸鱼鱼缸', enLabel: 'FISHBOWL', price: 160, slot: 'corner', tone: 'blue', desc: '名正言顺地摸鱼，就靠它了。' },
  { id: 'poster', name: '摸鱼海报', enLabel: 'POSTER', price: 140, slot: 'wall', tone: 'violet', desc: '墙上贴一张， Matters. 精神Flag。' },
  { id: 'cushion', name: '云朵抱枕', enLabel: 'CUSHION', price: 90, slot: 'floor', tone: 'violet', desc: '工位小憩，脑袋有了着落。' },
  { id: 'stringlights', name: '星星灯串', enLabel: 'LIGHTS', price: 200, slot: 'wall', tone: 'lemon', desc: '节日氛围瞬间到位，拍照很好看。' },
  { id: 'nameplate', name: '专属名牌', enLabel: 'NAMEPLATE', price: 100, slot: 'wall', tone: 'coral', desc: '研究员专属，工位正式认证。' },
]

export const decorations: DecorItem[] = raw.map((d) => ({ ...d, uri: svgToUri(decorSvg(d.id)) }))
export const decorMap: Record<string, DecorItem> = decorations.reduce(
  (acc, d) => { acc[d.id] = d; return acc },
  {} as Record<string, DecorItem>,
)
