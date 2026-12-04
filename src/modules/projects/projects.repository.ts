import { prisma } from '../../lib/prisma'

export const projectsRepository = {
  listPublished(categorySlug?: string) {
    return prisma.project.findMany({
      where: {
        published: true,
        ...(categorySlug && { category: { slug: categorySlug } }),
      },
      include: { category: true, image: true },
      orderBy: [{ category: { order: 'asc' } }, { order: 'asc' }],
    })
  },
}