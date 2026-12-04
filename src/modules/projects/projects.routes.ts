import { Router } from 'express'
import { validate } from '../../middlewares/validate'
import { projectsController } from './projects.controller'
import { listProjectsQuery } from './projects.schemas'

export const projectsRouter = Router()

projectsRouter.get('/', validate('query', listProjectsQuery), projectsController.list)