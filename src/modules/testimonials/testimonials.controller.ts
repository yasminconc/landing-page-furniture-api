import type { Request, Response } from 'express'
import type { CreateTestimonialBody, UpdateTestimonialBody } from './testimonials.schemas'
import { testimonialsService } from './testimonials.service'

export const testimonialsController = {
  async list(_req: Request, res: Response) {
    res.json({ data: await testimonialsService.list() })
  },

  async create(_req: Request, res: Response) {
    const body = res.locals.body as CreateTestimonialBody
    res.status(201).json({ data: await testimonialsService.create(body) })
  },

  async update(req: Request, res: Response) {
    const body = res.locals.body as UpdateTestimonialBody
    res.json({ data: await testimonialsService.update(String(req.params.id), body) })
  },

  async remove(req: Request, res: Response) {
    await testimonialsService.remove(String(req.params.id))
    res.status(204).end()
  },
}
