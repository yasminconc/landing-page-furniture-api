import type { Prisma } from '../../generated/prisma/client'
import { prisma } from '../../lib/prisma'

const include = { category: true, image: true } as const

export const projectsRepository = {
  listPublished(categorySlug?: string) {
    return prisma.project.findMany({
      where: {
        published: true,
        ...(categorySlug && { category: { slug: categorySlug } }),
      },
      include,
      orderBy: [{ category: { order: 'asc' } }, { order: 'asc' }],
    })
  },

  findById: (id: string) => prisma.project.findUnique({ where: { id }, include }),

  create: (data: Prisma.ProjectUncheckedCreateInput) =>
    prisma.project.create({ data, include }),

  update: (id: string, data: Prisma.ProjectUncheckedUpdateInput) =>
    prisma.project.update({ where: { id }, data, include }),

  delete: (id: string) => prisma.project.delete({ where: { id } }),
}
