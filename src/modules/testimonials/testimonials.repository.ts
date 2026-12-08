import type { Prisma } from '../../generated/prisma/client'
import { prisma } from '../../lib/prisma'

const include = { mainImage: true, secImage: true } as const

export const testimonialsRepository = {
  listPublished: () =>
    prisma.testimonial.findMany({
      where: { published: true },
      include,
      orderBy: { order: 'asc' },
    }),

  findById: (id: string) => prisma.testimonial.findUnique({ where: { id }, include }),

  create: (data: Prisma.TestimonialUncheckedCreateInput) =>
    prisma.testimonial.create({ data, include }),

  update: (id: string, data: Prisma.TestimonialUncheckedUpdateInput) =>
    prisma.testimonial.update({ where: { id }, data, include }),

  delete: (id: string) => prisma.testimonial.delete({ where: { id } }),
}
