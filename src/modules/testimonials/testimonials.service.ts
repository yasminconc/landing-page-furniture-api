import { AppError } from '../../shared/app-error'
import { toImageDto } from '../images/image.dto'
import { imagesRepository } from '../images/images.repository'
import { testimonialsRepository } from './testimonials.repository'
import type { CreateTestimonialBody, UpdateTestimonialBody } from './testimonials.schemas'

type TestimonialRow = NonNullable<Awaited<ReturnType<typeof testimonialsRepository.findById>>>

function toTestimonialDto(item: TestimonialRow) {
  return {
    id: item.id,
    author: item.author,
    text: item.text,
    secFocus: item.secFocus,
    mainImage: toImageDto(item.mainImage),
    secImage: toImageDto(item.secImage),
  }
}

async function ensureImagesExist(ids: (string | undefined)[]) {
  for (const id of ids) {
    if (id && !(await imagesRepository.findById(id))) {
      throw new AppError(400, 'IMAGE_NOT_FOUND', 'Imagem inexistente')
    }
  }
}

export const testimonialsService = {
  async list() {
    const items = await testimonialsRepository.listPublished()
    return items.map(toTestimonialDto)
  },

  async create(input: CreateTestimonialBody) {
    await ensureImagesExist([input.mainImageId, input.secImageId])
    return toTestimonialDto(await testimonialsRepository.create(input))
  },

  async update(id: string, input: UpdateTestimonialBody) {
    if (!(await testimonialsRepository.findById(id))) {
      throw new AppError(404, 'NOT_FOUND', 'Depoimento não encontrado')
    }

    await ensureImagesExist([input.mainImageId, input.secImageId])
    return toTestimonialDto(await testimonialsRepository.update(id, input))
  },

  async remove(id: string) {
    if (!(await testimonialsRepository.findById(id))) {
      throw new AppError(404, 'NOT_FOUND', 'Depoimento não encontrado')
    }
    await testimonialsRepository.delete(id)
  },
}