import { fileTypeFromBuffer } from 'file-type'
import { storage } from '../../lib/storage'
import { AppError } from '../../shared/app-error'
import { toImageDto } from './image.dto'
import { storeImage } from './image.service'
import { imagesRepository } from './images.repository'

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

export const imagesService = {
  async upload(file: Buffer, altText: string) {
    // Confere o tipo pelo conteúdo, não pelo nome: renomear um .txt para .jpg não engana
    const type = await fileTypeFromBuffer(file)
    if (!type || !ALLOWED_TYPES.includes(type.mime)) {
      throw new AppError(422, 'INVALID_IMAGE', 'Envie uma imagem JPEG, PNG ou WebP')
    }

    const stored = await storeImage(file)
    const image = await imagesRepository.create({ ...stored, altText })

    return { id: image.id, ...toImageDto(image) }
  },

  async remove(id: string) {
    const image = await imagesRepository.findById(id)
    if (!image) throw new AppError(404, 'NOT_FOUND', 'Imagem não encontrada')

    const usages = await imagesRepository.countUsages(id)
    if (usages > 0) {
      throw new AppError(
        409,
        'IMAGE_IN_USE',
        'A imagem está em uso por um projeto, depoimento ou item do mosaico'
      )
    }

    await imagesRepository.delete(id)
    await storage.removeFolder(image.baseKey)
  },
}
