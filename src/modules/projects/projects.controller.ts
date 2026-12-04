import type { Request, Response } from 'express'
import type { ListProjectsQuery } from './projects.schemas'
import { projectsService } from './projects.service'

export const projectsController = {
  async list(_req: Request, res: Response) {
    const { category } = res.locals.query as ListProjectsQuery
    res.json({ data: await projectsService.list(category) })
  },
}