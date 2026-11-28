import { prisma } from '../../config/database'
export const userRepository = {
  findByEmail: (email: string) => prisma.user.findUnique({ where: { email } }),
  findById: (id: string) => prisma.user.findUnique({ where: { id } }),
  create: (data: { name: string; email: string; passwordHash: string }) => prisma.user.create({ data }),
  update: (id: string, data: { name: string; email: string }) => prisma.user.update({ where: { id }, data })
}
