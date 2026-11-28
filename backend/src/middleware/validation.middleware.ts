import { NextFunction, Request, Response } from 'express'
import { ZodType } from 'zod'
import { AppError } from '../utils/http'
export const validate = (schema: ZodType) => (req: Request, _res: Response, next: NextFunction) => {
  const result = schema.safeParse(req.body)
  if (!result.success) return next(new AppError(400, result.error.issues[0]?.message || 'Invalid request'))
  req.body = result.data
  next()
}
