import { Router } from 'express'
import { publicCache } from './middlewares/public-cache'
import { categoriesRouter } from './modules/categories/categories.routes'
import { featuredRouter } from './modules/featured/featured.routes'
import { projectsRouter } from './modules/projects/projects.routes'
import { testimonialsRouter } from './modules/testimonials/testimonials.routes'

export const routes = Router()

routes.use('/categories', publicCache, categoriesRouter)
routes.use('/projects', publicCache, projectsRouter)
routes.use('/testimonials', publicCache, testimonialsRouter)
routes.use('/featured', publicCache, featuredRouter)