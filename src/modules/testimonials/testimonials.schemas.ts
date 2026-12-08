import { z } from 'zod'

const base = z.object({
	author: z.string().trim().min(1).max(120),
	text: z.string().trim().min(1).max(1000),
	mainImageId: z.string().min(1),
	secImageId: z.string().min(1),
	secFocus: z.string().regex(/^[a-z0-9% ]+$/i),
	order: z.number().int().min(0),
	published: z.boolean()
})

// Na criação, o que não vier ganha um valor padrão
export const createTestimonialBody = base.extend({
	secFocus: base.shape.secFocus.default('center center'),
	order: base.shape.order.default(0),
	published: base.shape.published.default(true)
})

// Na edição, tudo é opcional e nada ganha padrão
export const updateTestimonialBody = base.partial()

export type CreateTestimonialBody = z.infer<typeof createTestimonialBody>
export type UpdateTestimonialBody = z.infer<typeof updateTestimonialBody>
