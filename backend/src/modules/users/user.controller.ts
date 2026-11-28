import { Response, NextFunction } from 'express'
import { AuthRequest } from '../../middleware/auth.middleware'
import { userService } from './user.service'
export const userController = {
  me: async (req: AuthRequest, res: Response, next: NextFunction) => { try { res.json({ success: true, message: 'Profile retrieved', data: { user: await userService.me(req.auth!.userId) } }) } catch (e) { next(e) } },
  update: async (req: AuthRequest, res: Response, next: NextFunction) => { try { res.json({ success: true, message: 'Profile updated', data: { user: await userService.update(req.auth!.userId, req.body) } }) } catch (e) { next(e) } }
}
