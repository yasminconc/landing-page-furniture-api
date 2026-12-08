import { Router } from 'express'
import { publicCache } from './middlewares/public-cache'
import { requireAuth } from './middlewares/require-auth'
import { authRouter } from './modules/auth/auth.routes'
import { categoriesRouter } from './modules/categories/categories.routes'
import { featuredRouter } from './modules/featured/featured.routes'
import { adminFeaturedRouter } from './modules/featured/featured.admin.routes'
import { adminImagesRouter } from './modules/images/images.admin.routes'
import { adminProjectsRouter } from './modules/projects/projects.admin.routes'
import { projectsRouter } from './modules/projects/projects.routes'
import { testimonialsRouter } from './modules/testimonials/testimonials.routes'
import { adminTestimonialsRouter } from './modules/testimonials/testimonials.admin.routes'

export const routes = Router()

// Leituras públicas (com cache)
routes.use('/categories', publicCache, categoriesRouter)
routes.use('/projects', publicCache, projectsRouter)
routes.use('/testimonials', publicCache, testimonialsRouter)
routes.use('/featured', publicCache, featuredRouter)

// Login
routes.use('/auth', authRouter)

// Administração (exige token)
const admin = Router()
admin.use(requireAuth)
admin.use('/images', adminImagesRouter)
admin.use('/projects', adminProjectsRouter)
admin.use('/featured', adminFeaturedRouter)
admin.use('/testimonials', adminTestimonialsRouter)

routes.use('/admin', admin)