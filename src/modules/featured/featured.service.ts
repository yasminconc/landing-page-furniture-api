import { toImageDto } from '../images/image.dto'
import { featuredRepository } from './featured.repository'

export const featuredService = {
  async list() {
    const items = await featuredRepository.list()
    return items.map((item) => ({ id: item.id, order: item.order, image: toImageDto(item.image) }))
  },
  
   async replace(imageIds: string[]) {
    await featuredRepository.replaceAll(imageIds)
    return this.list()
  },
}
