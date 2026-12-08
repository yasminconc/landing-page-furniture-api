import bcrypt from 'bcryptjs'
import { env } from '../src/config/env'
import { prisma } from '../src/lib/prisma'

async function main() {
  if (!env.ADMIN_EMAIL || !env.ADMIN_PASSWORD) {
    throw new Error('Defina ADMIN_EMAIL e ADMIN_PASSWORD no .env antes de rodar este script')
  }

  const passwordHash = await bcrypt.hash(env.ADMIN_PASSWORD, 12)

  await prisma.adminUser.upsert({
    where: { email: env.ADMIN_EMAIL },
    update: { passwordHash },
    create: { email: env.ADMIN_EMAIL, passwordHash },
  })

  console.log('Administrador pronto:', env.ADMIN_EMAIL)
}

main()
  .catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
  .finally(() => prisma.$disconnect())