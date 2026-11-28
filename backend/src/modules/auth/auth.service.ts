import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { env } from '../../config/env'
import { AppError, publicUser } from '../../utils/http'
import { userRepository } from '../users/user.repository'

export const authService = {
  async register(input: { name: string; email: string; password: string }) {
    const email = input.email.toLowerCase()
    if (await userRepository.findByEmail(email)) throw new AppError(409, 'An account with this email already exists')
    const passwordHash = await bcrypt.hash(input.password, 12)
    const user = await userRepository.create({ name: input.name.trim(), email, passwordHash })
    return publicUser(user)
  },
  async login(input: { email: string; password: string }) {
    const user = await userRepository.findByEmail(input.email.toLowerCase())
    if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) throw new AppError(401, 'Invalid email or password')
    return publicUser(user)
  },
  token(userId: string) { return jwt.sign({}, env.JWT_SECRET, { subject: userId, expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions['expiresIn'] }) }
}
