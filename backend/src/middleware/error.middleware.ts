import { ErrorRequestHandler } from 'express'
import { AppError } from '../utils/http'
export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  const status = error instanceof AppError ? error.status : 500
  const message = error instanceof AppError ? error.message : 'Internal server error'
  res.status(status).json({ success: false, message })
}
