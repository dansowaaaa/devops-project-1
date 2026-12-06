
import { ErrorRequestHandler } from 'express'
import { AppError } from '../utils/http'

export const errorHandler: ErrorRequestHandler = (error, req, res, _next) => {
  const status = error instanceof AppError ? error.status : 500
  const message = error instanceof AppError ? error.message : 'Internal server error'

  if (status >= 500) {
    console.error(JSON.stringify({
      level: 'error',
      timestamp: new Date().toISOString(),
      method: req.method,
      path: req.path,
      status,
      errorName: error instanceof Error ? error.name : 'UnknownError'
    }))
  }

  res.status(status).json({
    success: false,
    message
  })
}
