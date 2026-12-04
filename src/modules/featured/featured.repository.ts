import { prisma } from '../../lib/prisma'

export const featuredRepository = {
  list: () =>
    prisma.featuredItem.findMany({ include: { image: true }, orderBy: { order: 'asc' } }),
}