import { z } from 'zod'

export const listProjectsQuery = z.object({
  category: z.string().regex(/^[a-z-]+$/).optional(),
})

export type ListProjectsQuery = z.infer<typeof listProjectsQuery>