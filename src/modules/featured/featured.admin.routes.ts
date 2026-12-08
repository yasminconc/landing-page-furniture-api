import { Router } from 'express'
import { z } from 'zod'
import { validate } from '../../middlewares/validate'
import { featuredController } from './featured.controller'

const replaceBody = z.object({ imageIds: z.array(z.string().min(1)).min(1).max(6) })

export const adminFeaturedRouter = Router()
adminFeaturedRouter.put('/', validate('body', replaceBody), featuredController.replace)