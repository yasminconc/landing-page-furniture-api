import { z } from 'zod'

export const createImageBody = z.object({
  altText: z.string().trim().min(3).max(200),
})

export const idParams = z.object({ id: z.string().min(1) })

export type CreateImageBody = z.infer<typeof createImageBody>