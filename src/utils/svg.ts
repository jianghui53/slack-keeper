/**
 * 把内联 SVG 字符串转成 data URI，交给 <image> 渲染。
 * 小程序 WXML 不支持 <svg> 标签，因此 H5 / 小程序 / App 统一走 image + base64 SVG，
 * 全程不引入图片资源文件、不引入图标库。
 * 用 uni.arrayBufferToBase64 而不是 btoa，保证小程序端可用。
 */
export function svgToUri(svg: string): string {
  const binary = encodeURIComponent(svg)
    .replace(/%([0-9A-F]{2})/gi, (_, hex: string) => String.fromCharCode(parseInt(hex, 16)))
  const buffer = new ArrayBuffer(binary.length)
  const bytes = new Uint8Array(buffer)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i) & 0xff
  }
  return `data:image/svg+xml;base64,${uni.arrayBufferToBase64(buffer)}`
}
