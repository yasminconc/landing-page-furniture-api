import { categoriesRepository } from './categories.repository'

export const categoriesService = {
  async list() {
    const categories = await categoriesRepository.list()
    return categories.map(({ slug, label }) => ({ slug, label }))
  },
}