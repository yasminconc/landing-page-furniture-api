import type { Request, Response } from 'express'
import { testimonialsService } from './testimonials.service'

export const testimonialsController = {
  async list(_req: Request, res: Response) {
    res.json({ data: await testimonialsService.list() })
  },
}