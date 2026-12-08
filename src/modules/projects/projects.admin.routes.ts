import { Router } from 'express'
import { validate } from '../../middlewares/validate'
import { idParams } from '../images/images.schemas'
import { projectsController } from './projects.controller'
import { createProjectBody, updateProjectBody } from './projects.schemas'

export const adminProjectsRouter = Router()

adminProjectsRouter.post('/', validate('body', createProjectBody), projectsController.create)
adminProjectsRouter.patch(
  '/:id',
  validate('params', idParams),
  validate('body', updateProjectBody),
  projectsController.update
)
adminProjectsRouter.delete('/:id', validate('params', idParams), projectsController.remove)