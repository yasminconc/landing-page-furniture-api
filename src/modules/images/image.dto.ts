import type { Image } from '../../generated/prisma/client'
import { imageUrls } from './image.service'

export function toImageDto(image: Image) {
  return {
    alt: image.altText,
    width: image.width,
    height: image.height,
    blurDataUrl: image.blurDataUrl,
    ...imageUrls(image.baseKey),
  }
}