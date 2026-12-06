
import cors from 'cors'
import express from 'express'
import rateLimit from 'express-rate-limit'
import helmet from 'helmet'
import { env } from './config/env'
import { prisma } from './config/database'
import { errorHandler } from './middleware/error.middleware'
import { csrfProtect } from './middleware/auth.middleware'
import { authRoutes } from './modules/auth/auth.routes'
import { userRoutes } from './modules/users/user.routes'

export const app = express()

// Trust CloudFront and Nginx as reverse proxies.
app.set('trust proxy', 2)

app.use(helmet())

app.use(cors({
  origin: env.FRONTEND_URL.split(',').map(value => value.trim()),
  credentials: true
}))

app.use(express.json({ limit: '20kb' }))

app.get('/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`
    res.json({ status: 'healthy', database: 'connected' })
  } catch {
    res.status(503).json({ status: 'unhealthy', database: 'unavailable' })
  }
})

app.use(
  '/api/v1/auth',
  rateLimit({
    windowMs: 15 * 60_000,
    limit: 20,
    standardHeaders: 'draft-8',
    legacyHeaders: false
  }),
  authRoutes
)

app.use('/api/v1/users', csrfProtect, userRoutes)

app.use(errorHandler)
