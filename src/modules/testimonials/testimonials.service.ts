import { toImageDto } from '../images/image.dto'
import { testimonialsRepository } from './testimonials.repository'

export const testimonialsService = {
  async list() {
    const items = await testimonialsRepository.listPublished()

    return items.map((item) => ({
      id: item.id,
      author: item.author,
      text: item.text,
      secFocus: item.secFocus,
      mainImage: toImageDto(item.mainImage),
      secImage: toImageDto(item.secImage),
    }))
  },
}