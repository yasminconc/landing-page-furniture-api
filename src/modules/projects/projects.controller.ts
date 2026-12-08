import type { Request, Response } from 'express'
import type {
  CreateProjectBody,
  ListProjectsQuery,
  UpdateProjectBody,
} from './projects.schemas'
import { projectsService } from './projects.service'

export const projectsController = {
  async list(_req: Request, res: Response) {
    const { category } = res.locals.query as ListProjectsQuery
    res.json({ data: await projectsService.list(category) })
  },

  async create(_req: Request, res: Response) {
    const body = res.locals.body as CreateProjectBody
    res.status(201).json({ data: await projectsService.create(body) })
  },

  async update(req: Request, res: Response) {
    const body = res.locals.body as UpdateProjectBody
    res.json({ data: await projectsService.update(String(req.params.id), body) })
  },

  async remove(req: Request, res: Response) {
    await projectsService.remove(String(req.params.id))
    res.status(204).end()
  },
}
