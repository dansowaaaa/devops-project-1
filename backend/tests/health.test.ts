import { describe, expect, it, vi } from 'vitest'
vi.mock('../src/config/database', () => ({ prisma: { $queryRaw: vi.fn().mockResolvedValue(1) } }))
vi.mock('../src/config/env', () => ({ env: { NODE_ENV: 'test', FRONTEND_URL: 'http://localhost:5173', CSRF_COOKIE_NAME: 'akwaaba_csrf', JWT_SECRET: 'a'.repeat(32), JWT_EXPIRES_IN: '1d', PORT: 4000 } }))
import request from 'supertest'
import { app } from '../src/app'
describe('health', () => { it('reports service availability', async () => { const response = await request(app).get('/health'); expect(response.status).toBe(200); expect(response.body.status).toBe('healthy') }) })
