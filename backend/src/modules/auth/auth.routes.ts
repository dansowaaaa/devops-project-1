import { Router } from 'express'
import { authController } from './auth.controller'
import { validate } from '../../middleware/validation.middleware'
import { loginSchema, registerSchema } from './auth.validation'
import { csrfProtect } from '../../middleware/auth.middleware'
export const authRoutes = Router()
authRoutes.post('/register', validate(registerSchema), authController.register)
authRoutes.post('/login', validate(loginSchema), authController.login)
authRoutes.post('/logout', csrfProtect, authController.logout)
