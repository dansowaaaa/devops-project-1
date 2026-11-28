import { Router } from 'express'
import { authenticate } from '../../middleware/auth.middleware'
import { validate } from '../../middleware/validation.middleware'
import { userController } from './user.controller'
import { updateUserSchema } from './user.validation'
export const userRoutes = Router()
userRoutes.get('/me', authenticate, userController.me)
userRoutes.patch('/me', authenticate, validate(updateUserSchema), userController.update)
