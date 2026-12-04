import type { RequestHandler } from 'express'
import type { z } from 'zod'
import { AppError } from '../shared/app-error'

type Source = 'body' | 'query' | 'params'

export const validate =
  (source: Source, schema: z.ZodType): RequestHandler =>
  (req, res, next) => {
    const result = schema.safeParse(req[source])

    if (!result.success) {
      return next(
        new AppError(400, 'VALIDATION_ERROR', 'Dados inválidos', result.error.issues)
      )
    }

    res.locals[source] = result.data
    next()
  }