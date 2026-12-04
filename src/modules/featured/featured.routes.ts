import { Router } from 'express'
import { featuredController } from './featured.controller'

export const featuredRouter = Router()
featuredRouter.get('/', featuredController.list)