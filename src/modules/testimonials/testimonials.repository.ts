import { prisma } from '../../lib/prisma'

export const testimonialsRepository = {
  listPublished: () =>
    prisma.testimonial.findMany({
      where: { published: true },
      include: { mainImage: true, secImage: true },
      orderBy: { order: 'asc' },
    }),
}