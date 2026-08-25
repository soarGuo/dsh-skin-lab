/**
 * Client-side image helpers for custom backdrops: load a picked file, scale
 * it down to a 1920px long edge and re-encode as JPEG, so the durable
 * settings value stays small (a few hundred KB instead of raw megabytes).
 */

/** Max accepted source size (reject before reading). */
export const MAX_SOURCE_BYTES = 5 * 1024 * 1024

/** Longest edge of the compressed result. */
const MAX_EDGE = 1920

/** JPEG quality for the re-encode. */
const JPEG_QUALITY = 0.82

/**
 * Compress one picked image file into a JPEG data URI.
 * @param file - the picked file (image/*).
 * @returns the compressed data URI ready for `applyBackground`.
 * @throws on oversize, non-image, or decode failure.
 */
export async function compressBackdropImage(file: File): Promise<string> {
  if (file.size > MAX_SOURCE_BYTES) {
    throw new Error('图片超过 5MB，请换一张小一点的')
  }
  if (!file.type.startsWith('image/')) {
    throw new Error('请选择图片文件')
  }
  const source = await readAsDataUrl(file)
  const image = await loadImage(source)
  const scale = Math.min(1, MAX_EDGE / Math.max(image.naturalWidth, image.naturalHeight))
  const width = Math.max(1, Math.round(image.naturalWidth * scale))
  const height = Math.max(1, Math.round(image.naturalHeight * scale))
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  if (context === null) throw new Error('当前浏览器无法处理图片')
  context.drawImage(image, 0, 0, width, height)
  const dataUrl = canvas.toDataURL('image/jpeg', JPEG_QUALITY)
  // toDataURL falls back to PNG with "data:," on failure; verify JPEG.
  if (!dataUrl.startsWith('data:image/jpeg')) {
    throw new Error('图片压缩失败，请换一张图片')
  }
  return dataUrl
}

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const value = reader.result
      if (typeof value === 'string') resolve(value)
      else reject(new Error('图片读取失败'))
    }
    reader.onerror = () => { reject(new Error('图片读取失败')) }
    reader.readAsDataURL(file)
  })
}

function loadImage(source: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => { resolve(image) }
    image.onerror = () => { reject(new Error('图片解码失败，请换一张图片')) }
    image.src = source
  })
}
