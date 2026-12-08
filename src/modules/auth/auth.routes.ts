import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { validate } from '../../middlewares/validate'
import { AppError } from '../../shared/app-error'
import { authController } from './auth.controller'
import { loginBody } from './auth.schemas'

// No máximo 10 tentativas de login a cada 15 minutos por endereço
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, _res, next) =>
    next(new AppError(429, 'TOO_MANY_REQUESTS', 'Muitas tentativas. Tente de novo em alguns minutos.')),
})

export const authRouter = Router()

authRouter.post('/login', loginLimiter, validate('body', loginBody), authController.login)