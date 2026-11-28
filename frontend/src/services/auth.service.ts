import { api } from '../api/client'
import type { User } from '../types/auth'
export const authService = {
  login: (email: string, password: string) => api<{ user: User }>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (name: string, email: string, password: string) => api<{ user: User }>('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) }),
  logout: () => api<Record<string, never>>('/auth/logout', { method: 'POST' })
}
