import { z } from 'zod'

export const listProjectsQuery = z.object({
  category: z.string().regex(/^[a-z-]+$/).optional(),
})

const base = z.object({
  categorySlug: z.string().regex(/^[a-z-]+$/),
  imageId: z.string().min(1),
  title: z.string().trim().min(1).max(120),
  subtitle: z.string().trim().max(120).optional(),
  expectation: z.string().trim().min(1).max(500),
  wood: z.string().trim().min(1).max(120),
  finish: z.string().trim().min(1).max(120),
  highlight: z.string().trim().max(300).optional(),
  client: z.string().trim().max(160).optional(),
  detailFocus: z.string().regex(/^[a-z0-9% ]+$/i),
  order: z.number().int().min(0),
  published: z.boolean(),
})

// Na criação, o que não vier ganha um valor padrão
export const createProjectBody = base.extend({
  detailFocus: base.shape.detailFocus.default('center center'),
  order: base.shape.order.default(0),
  published: base.shape.published.default(true),
})

// Na edição, tudo é opcional e nada ganha padrão (senão um PATCH zeraria a ordem)
export const updateProjectBody = base.partial()

export type ListProjectsQuery = z.infer<typeof listProjectsQuery>
export type CreateProjectBody = z.infer<typeof createProjectBody>
export type UpdateProjectBody = z.infer<typeof updateProjectBody>
