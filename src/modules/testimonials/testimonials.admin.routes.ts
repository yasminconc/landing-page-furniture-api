import { Router } from 'express'
import { validate } from '../../middlewares/validate'
import { idParams } from '../images/images.schemas'
import { testimonialsController } from './testimonials.controller'
import { createTestimonialBody, updateTestimonialBody } from './testimonials.schemas'

export const adminTestimonialsRouter = Router()

adminTestimonialsRouter.post(
  '/',
  validate('body', createTestimonialBody),
  testimonialsController.create
)
adminTestimonialsRouter.patch(
  '/:id',
  validate('params', idParams),
  validate('body', updateTestimonialBody),
  testimonialsController.update
)
adminTestimonialsRouter.delete(
  '/:id',
  validate('params', idParams),
  testimonialsController.remove
)