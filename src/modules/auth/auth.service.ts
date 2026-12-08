import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { env } from '../../config/env'
import { AppError } from '../../shared/app-error'
import { authRepository } from './auth.repository'

const invalidCredentials = () =>
  new AppError(401, 'INVALID_CREDENTIALS', 'E-mail ou senha inválidos')

export const authService = {
  async login(email: string, password: string) {
    const admin = await authRepository.findAdminByEmail(email)
    if (!admin) throw invalidCredentials()

    const passwordOk = await bcrypt.compare(password, admin.passwordHash)
    if (!passwordOk) throw invalidCredentials()

    const token = jwt.sign({}, env.JWT_SECRET, {
      subject: admin.id,
      algorithm: 'HS256',
      expiresIn: env.JWT_EXPIRES_IN_SECONDS,
    })

    return { token, expiresIn: env.JWT_EXPIRES_IN_SECONDS }
  },
}