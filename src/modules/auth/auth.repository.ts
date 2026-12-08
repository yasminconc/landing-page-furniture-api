import { prisma } from '../../lib/prisma'

export const authRepository = {
  findAdminByEmail: (email: string) => prisma.adminUser.findUnique({ where: { email } }),
}
