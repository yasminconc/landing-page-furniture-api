import { prisma } from '../../lib/prisma'

export const categoriesRepository = {
  list: () => prisma.category.findMany({ orderBy: { order: 'asc' } }),
}