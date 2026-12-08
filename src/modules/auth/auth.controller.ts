import type { Request, Response } from 'express'
import type { LoginBody } from './auth.schemas'
import { authService } from './auth.service'

export const authController = {
  async login(_req: Request, res: Response) {
    const { email, password } = res.locals.body as LoginBody
    res.json({ data: await authService.login(email, password) })
  },
}
