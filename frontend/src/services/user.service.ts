import { api } from '../api/client'
import type { User } from '../types/auth'
export const userService = {
  me: () => api<{ user: User }>('/users/me'),
  update: (name: string, email: string) => api<{ user: User }>('/users/me', { method: 'PATCH', body: JSON.stringify({ name, email }) })
}
