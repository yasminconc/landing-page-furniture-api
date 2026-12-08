import type { Prisma } from '../../generated/prisma/client'
import { AppError } from '../../shared/app-error'
import { categoriesRepository } from '../categories/categories.repository'
import { toImageDto } from '../images/image.dto'
import { imagesRepository } from '../images/images.repository'
import type { CreateProjectBody, UpdateProjectBody } from './projects.schemas'
import { projectsRepository } from './projects.repository'

type ProjectRow = NonNullable<Awaited<ReturnType<typeof projectsRepository.findById>>>

function toProjectDto(project: ProjectRow) {
  return {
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
  }
}

async function findCategoryId(slug: string) {
  const category = await categoriesRepository.findBySlug(slug)
  if (!category) throw new AppError(400, 'CATEGORY_NOT_FOUND', 'Categoria inexistente')
  return category.id
}

async function ensureImageExists(imageId: string) {
  if (!(await imagesRepository.findById(imageId))) {
    throw new AppError(400, 'IMAGE_NOT_FOUND', 'Imagem inexistente')
  }
}

export const projectsService = {
  async list(categorySlug?: string) {
    const projects = await projectsRepository.listPublished(categorySlug)
    return projects.map(toProjectDto)
  },

  async create(input: CreateProjectBody) {
    const { categorySlug, ...fields } = input

    const categoryId = await findCategoryId(categorySlug)
    await ensureImageExists(fields.imageId)

    return toProjectDto(await projectsRepository.create({ ...fields, categoryId }))
  },

  async update(id: string, input: UpdateProjectBody) {
    if (!(await projectsRepository.findById(id))) {
      throw new AppError(404, 'NOT_FOUND', 'Projeto não encontrado')
    }

    const { categorySlug, ...fields } = input
    const data: Prisma.ProjectUncheckedUpdateInput = { ...fields }

    if (categorySlug) data.categoryId = await findCategoryId(categorySlug)
    if (fields.imageId) await ensureImageExists(fields.imageId)

    return toProjectDto(await projectsRepository.update(id, data))
  },

  async remove(id: string) {
    if (!(await projectsRepository.findById(id))) {
      throw new AppError(404, 'NOT_FOUND', 'Projeto não encontrado')
    }
    await projectsRepository.delete(id)
  },
}