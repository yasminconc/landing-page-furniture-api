import type { Request, Response } from 'express'
import { featuredService } from './featured.service'

export const featuredController = {
  async list(_req: Request, res: Response) {
    res.json({ data: await featuredService.list() })
  },

   async replace(_req: Request, res: Response) {
    const { imageIds } = res.locals.body as { imageIds: string[] }
    res.json({ data: await featuredService.replace(imageIds) })
  },
}