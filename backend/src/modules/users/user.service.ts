import { userRepository } from './user.repository'
import { AppError, publicUser } from '../../utils/http'
export const userService = {
  async me(id: string) { const user = await userRepository.findById(id); if (!user) throw new AppError(401, 'Authentication required'); return publicUser(user) },
  async update(id: string, input: { name: string; email: string }) { const email = input.email.toLowerCase(); const existing = await userRepository.findByEmail(email); if (existing && existing.id !== id) throw new AppError(409, 'An account with this email already exists'); return publicUser(await userRepository.update(id, { name: input.name.trim(), email })) }
}
