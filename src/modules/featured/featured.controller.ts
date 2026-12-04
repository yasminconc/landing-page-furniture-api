import type { Request, Response } from 'express'
import { featuredService } from './featured.service'

export const featuredController = {
  async list(_req: Request, res: Response) {
    res.json({ data: await featuredService.list() })
  },
}