import { prisma } from '../../lib/prisma'

export const featuredRepository = {
  list: () =>
    prisma.featuredItem.findMany({ include: { image: true }, orderBy: { order: 'asc' } }),

  replaceAll: (imageIds: string[]) =>
    prisma.$transaction([
      prisma.featuredItem.deleteMany(),
      prisma.featuredItem.createMany({
        data: imageIds.map((imageId, order) => ({ imageId, order })),
      }),
    ]),
}