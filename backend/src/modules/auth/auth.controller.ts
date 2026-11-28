import { NextFunction, Request, Response } from 'express'
import crypto from 'node:crypto'
import { env } from '../../config/env'
import { authService } from './auth.service'

const sameSite: 'lax' | 'none' = env.NODE_ENV === 'production' ? 'none' : 'lax'
const cookieOptions = { httpOnly: true, secure: env.NODE_ENV === 'production', sameSite, path: '/', maxAge: 86_400_000 }
const csrfOptions = { ...cookieOptions, httpOnly: false }
const establishSession = (res: Response, userId: string) => {
  res.cookie('akwaaba_auth', authService.token(userId), cookieOptions)
  res.cookie(env.CSRF_COOKIE_NAME, crypto.randomBytes(32).toString('hex'), csrfOptions)
}
export const authController = {
  register: async (req: Request, res: Response, next: NextFunction) => { try { const user = await authService.register(req.body); establishSession(res, user.id); res.status(201).json({ success: true, message: 'Registration successful', data: { user } }) } catch (e) { next(e) } },
  login: async (req: Request, res: Response, next: NextFunction) => { try { const user = await authService.login(req.body); establishSession(res, user.id); res.json({ success: true, message: 'Login successful', data: { user } }) } catch (e) { next(e) } },
  logout: (_req: Request, res: Response) => { res.clearCookie('akwaaba_auth', cookieOptions); res.clearCookie(env.CSRF_COOKIE_NAME, csrfOptions); res.json({ success: true, message: 'Logout successful', data: {} }) }
}
