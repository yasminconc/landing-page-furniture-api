import { prisma } from '../../lib/prisma'

export const imagesRepository = {
  create: (data: {
    baseKey: string
    altText: string
    width: number
    height: number
    blurDataUrl: string | null
  }) => prisma.image.create({ data }),

  findById: (id: string) => prisma.image.findUnique({ where: { id } }),

  delete: (id: string) => prisma.image.delete({ where: { id } }),

  // Quantos registros do site ainda usam esta foto
  async countUsages(id: string) {
    const counts = await Promise.all([
      prisma.project.count({ where: { imageId: id } }),
      prisma.testimonial.count({ where: { mainImageId: id } }),
      prisma.testimonial.count({ where: { secImageId: id } }),
      prisma.featuredItem.count({ where: { imageId: id } }),
    ])
    return counts.reduce((sum, count) => sum + count, 0)
  },
}
