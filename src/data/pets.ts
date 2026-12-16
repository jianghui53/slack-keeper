import type { BreedDef, Pet, PetSpecies, SpeciesDef } from '@/types'
import { svgToUri } from '@/utils/svg'
import { dogSvg } from './svgs'

// 等级阈值（累计观察分钟）：0 / 30 / 2h / 6h / 1天 / 3天 / 1周 / 2周 / 1月
export const levelMinutes = [0, 30, 120, 360, 1440, 4320, 10080, 20160, 43200]

// 物种级共享配置：等级名、阈值、台词同一物种共用。
export const speciesDefs: Record<PetSpecies, SpeciesDef> = {
  cat: {
    species: 'cat',
    speciesName: '猫猫',
    levelNames: ['奶猫崽', '桌边小咪', '茶水间常客', '带薪睡神', '会议猫王', '午休霸主', '摸鱼总管', '金牌饲养员', '反卷猫神'],
    levelMinutes,
    lines: [
      '哼，带罐头来才理你 🐟',
      '研究员，今天也辛苦啦。',
      '这个观察记录，本猫给满分。',
      '摸鱼可以，别被老板发现。',
      '喵——（翻译：再来一次）',
    ],
  },
  dog: {
    species: 'dog',
    speciesName: '狗狗',
    levelNames: ['小奶狗', '工位小狗', '茶水间搭子', '趴桌小狗', '会议犬使', '走廊巡长', '全层巡视官', '金牌遛狗官', '反卷狗王'],
    levelMinutes,
    lines: [
      '汪！出去溜一圈吧！',
      '好耶！又完成一次观察！',
      '研究员最棒了，尾巴摇成螺旋桨 🐕',
      '这趟茶水间，我申请同行。',
      '汪汪——（翻译：再来一次）',
    ],
  },
}

// 初始免费品种（引导页唯一可选）。
export const STARTER_BREED = 'cat_huayuan'

// 品种表：猫线先上线；dog_shiba 为隐藏占位，仅用于旧用户数据迁移（狗线后续再做）。
export const breeds: BreedDef[] = [
  {
    id: 'cat_huayuan',
    species: 'cat',
    name: '小田园',
    rarity: 'common',
    price: 0,
    unlockType: 'free',
    desc: '普通家猫，不挑食不挑窝，是你最忠实的摸鱼同谋。',
    asset: '/static/pets/cat_huayuan.jpg',
  },
  {
    id: 'cat_daiju',
    species: 'cat',
    name: '大橘',
    rarity: 'common',
    price: 200,
    unlockType: 'buy',
    desc: '十橘九胖，剩下一只特别胖。撸起来手感一流。',
    asset: '/static/pets/cat_daiju.jpg',
  },
  {
    id: 'cat_nainiu',
    species: 'cat',
    name: '奶牛猫',
    rarity: 'rare',
    price: 500,
    unlockType: 'buy',
    desc: '黑白配色像穿了燕尾服，桌前最优雅的那一位。',
    asset: '/static/pets/cat_nainiu.jpg',
  },
  {
    id: 'cat_huaban',
    species: 'cat',
    name: '虎斑猫',
    rarity: 'rare',
    price: 500,
    unlockType: 'buy',
    desc: '一身虎纹威风凛凛，其实是个会在键盘上踩字的憨憨。',
    asset: '/static/pets/cat_huaban.jpg',
  },
  {
    id: 'cat_xianluo',
    species: 'cat',
    name: '暹罗猫',
    rarity: 'epic',
    price: 1200,
    unlockType: 'buy',
    desc: '蓝宝石般的眼睛，深色的小脸，图鉴里的颜值担当。',
    asset: '/static/pets/cat_xianluo.jpg',
  },
  {
    id: 'cat_hei',
    species: 'cat',
    name: '玄猫',
    rarity: 'epic',
    price: 0,
    unlockType: 'achievement',
    unlockTarget: 1000,
    desc: '通体乌黑、金瞳如炬。累计观察满 1000 分钟即可结缘。',
    asset: '/static/pets/cat_hei.jpg',
  },
  {
    id: 'dog_shiba',
    species: 'dog',
    name: '小柴犬',
    rarity: 'common',
    price: 0,
    unlockType: 'free',
    desc: '热情摇尾的出门搭子。狗线内容建设中，敬请期待。',
    // 迁移占位：复用现有手绘 SVG 作为形象，隐藏不出现在图鉴/商店。
    asset: svgToUri(dogSvg()),
    hidden: true,
  },
]

export const breedMap: Record<string, BreedDef> = breeds.reduce(
  (acc, b) => { acc[b.id] = b; return acc },
  {} as Record<string, BreedDef>,
)

// 空值兜底：找不到品种时回退到初始品种，避免渲染崩溃（经验：判定函数内做 null-safe）。
export function getBreed(id: string | undefined | null): BreedDef {
  return (id && breedMap[id]) || breedMap[STARTER_BREED]
}

export function speciesOf(breedId: string): SpeciesDef {
  return speciesDefs[getBreed(breedId).species]
}

// 图鉴 / 商店展示的品种（排除隐藏占位）。
export const visibleBreeds: BreedDef[] = breeds.filter((b) => !b.hidden)

// 图鉴预留：尚未开放解锁的物种预告（展示用，不可购买/切换）。
// 等对应物种上线后，把对应品种从 breeds 的 hidden 占位转为正式可见即可。
export const comingSoonBreeds: BreedDef[] = breeds.filter((b) => b.hidden)

// 行为落地反馈：完成某行为后宠物的小反应
export const behaviorLines: Record<string, string> = {
  hydrate: '咕咚……本宠物也渴了 🐟',
  stretch: '自检完毕，状态良好～',
  window: '窗外有小鸟！喵！',
  breathe: '呼——放松，放松。',
  tidy: '桌面干净，本宠物满意。',
  walk: '走走走！我也想去！',
  tea: '带点好吃的回来呀～',
  pet: '呼噜呼噜……（开心）',
}

export function levelFromExp(exp: number): number {
  let level = 1
  for (let i = 0; i < levelMinutes.length; i++) {
    if (exp >= levelMinutes[i]) level = i + 1
  }
  return level
}

// 宠物初始属性工厂。storage 与 pet store 共用，保证重置口径一致。
// 每个新解锁的品种都从 1 级、0 经验开始养成。
export function defaultPet(breedId: string): Pet {
  return {
    breed: breedId,
    name: getBreed(breedId).name,
    level: 1,
    exp: 0,
    satiety: 78,
    mood: 92,
    bond: 46,
    cleanliness: 65,
    lastDecayAt: Date.now(),
  }
}

// 存储读取的兜底：空对象（宠物状态按品种懒加载，不预置）。
export function emptyPets(): Record<string, Pet> {
  return {}
}
