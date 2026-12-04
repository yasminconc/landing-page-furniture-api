import { Router } from 'express'
import { testimonialsController } from './testimonials.controller'

export const testimonialsRouter = Router()
testimonialsRouter.get('/', testimonialsController.list)