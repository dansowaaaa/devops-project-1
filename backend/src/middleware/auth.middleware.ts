import { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import { env } from '../config/env'
import { AppError } from '../utils/http'

export interface AuthRequest extends Request { auth?: { userId: string } }
const readCookie = (header: string | undefined, name: string) => header?.split(';').map(v => v.trim()).find(v => v.startsWith(`${name}=`))?.slice(name.length + 1)
export const authenticate = (req: AuthRequest, _res: Response, next: NextFunction) => {
  try { const token = readCookie(req.headers.cookie, 'akwaaba_auth'); if (!token) throw new Error(); const payload = jwt.verify(token, env.JWT_SECRET) as { sub: string }; req.auth = { userId: payload.sub }; next() } catch { next(new AppError(401, 'Authentication required')) }
}
export const csrfProtect = (req: Request, _res: Response, next: NextFunction) => {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next()
  const cookie = readCookie(req.headers.cookie, env.CSRF_COOKIE_NAME)
  if (!cookie || cookie !== req.headers['x-csrf-token']) return next(new AppError(403, 'Invalid security token'))
  next()
}
