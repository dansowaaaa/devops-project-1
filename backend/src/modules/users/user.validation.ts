import { z } from 'zod'
export const updateUserSchema = z.object({ name: z.string().trim().min(2).max(100), email: z.string().trim().email().max(255) })
