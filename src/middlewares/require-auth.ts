import type { RequestHandler } from 'express'
import jwt from 'jsonwebtoken'
import { env } from '../config/env'
import { AppError } from '../shared/app-error'

export const requireAuth: RequestHandler = (req, res, next) => {
  const header = req.headers.authorization
  const token = header?.startsWith('Bearer ') ? header.slice(7) : undefined

  if (!token) {
    return next(new AppError(401, 'UNAUTHORIZED', 'Envie o token no cabeçalho Authorization'))
  }

  try {
    const payload = jwt.verify(token, env.JWT_SECRET, { algorithms: ['HS256'] })
    res.locals.adminId = typeof payload === 'string' ? undefined : payload.sub
    next()
  } catch {
    next(new AppError(401, 'UNAUTHORIZED', 'Token inválido ou expirado'))
  }
}