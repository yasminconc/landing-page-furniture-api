import { toImageDto } from '../images/image.dto'
import { projectsRepository } from './projects.repository'

export const projectsService = {
  async list(categorySlug?: string) {
    const projects = await projectsRepository.listPublished(categorySlug)

    return projects.map((project) => ({
      id: project.id,
      category: project.category.slug,
      title: project.title,
      subtitle: project.subtitle,
      wood: project.wood,
      finish: project.finish,
      expectation: project.expectation,
      highlight: project.highlight,
      client: project.client,
      detailFocus: project.detailFocus,
      image: toImageDto(project.image),
    }))
  },
}