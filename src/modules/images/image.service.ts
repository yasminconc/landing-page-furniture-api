import { randomUUID } from 'node:crypto'
import sharp from 'sharp'
import { env } from '../../config/env'
import { storage } from '../../lib/storage'

export const WIDTHS = [480, 800, 1280, 1920] as const

export async function storeImage(input: Buffer) {
  // Corrige a rotação das fotos de celular e descobre as dimensões reais
  const { data: oriented, info } = await sharp(input)
    .rotate()
    .toBuffer({ resolveWithObject: true })

  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const baseKey = `images/${now.getFullYear()}/${month}/${randomUUID()}`

  // Uma variante WebP por largura, sem ampliar fotos pequenas
  await Promise.all(
    WIDTHS.map(async (width) => {
      const buffer = await sharp(oriented)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toBuffer()
      await storage.put(`${baseKey}/${width}.webp`, buffer, 'image/webp')
    })
  )

  // Miniatura de 20 px, embutida como texto, usada como placeholder desfocado
  const tiny = await sharp(oriented).resize({ width: 20 }).webp({ quality: 40 }).toBuffer()
  const blurDataUrl = `data:image/webp;base64,${tiny.toString('base64')}`

  return { baseKey, width: info.width, height: info.height, blurDataUrl }
}

export function imageUrls(baseKey: string) {
  const url = (width: number) => `${env.PUBLIC_FILES_URL}/${baseKey}/${width}.webp`

  return {
    src: url(1280),
    srcSet: WIDTHS.map((width) => `${url(width)} ${width}w`).join(', '),
  }
}