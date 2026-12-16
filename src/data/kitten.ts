import { svgToUri } from '@/utils/svg'

export function growthIndex(level: number) {
  return level <= 2 ? 0 : level <= 5 ? 1 : level <= 8 ? 2 : 3
}

export const growthNames = ['小奶猫', '幼猫', '少年猫', '成年猫']

// Percentages of a square stage. Every age has the same floor and water line.
//                         head width, head top, shoulder top, torso width, tail size
const proportions = [
  [60, 34, 59, 44, 21],
  [61, 32, 57, 46, 22],
  [62, 29, 54, 48, 24],
  [63, 27, 52, 49, 25],
  [64, 25, 50, 50, 26],
  [64, 23, 48, 52, 27],
  [65, 21, 46, 53, 28],
  [65, 19, 44, 54, 29],
  [66, 17, 42, 56, 30],
]

export function kittenRig(level: number) {
  const index = Math.max(0, Math.min(proportions.length - 1, level - 1))
  const [width, top, shoulder, body, tail] = proportions[index]
  const height = width * .718
  // Nose and tongue live inside the head group. Land the tongue base at y=74.
  const drop = (74 - top) / height - .68
  return {
    head: {
      top: top + '%', left: 50 - width / 2 + '%', width: width + '%', height: height + '%',
      '--drop': drop * 100 + '%',
      '--angle': [-8, -7, -6, -4][growthIndex(index + 1)] + 'deg',
      '--eye': (23 - index * .36) + '%',
    },
    body: { top: shoulder + '%', left: 50 - body / 2 + '%', width: body + '%', height: 96 - shoulder + '%' },
    tail: { left: 50 + body * .25 + '%', width: tail + '%', height: tail + '%' },
  }
}

// Eyelids occupy the same sockets as the amber irises.
export const eyelid = svgToUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 48">
  <path d="M6 31 Q31 1 58 31 Q31 14 6 31" fill="#59332e"/>
  <path d="M15 24Q7 25 3 20Q7 28 12 28" fill="#59332e"/>
</svg>`)
