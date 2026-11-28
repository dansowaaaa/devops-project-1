import type { ApiResponse } from '../types/auth'
const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api/v1'
const csrfToken = () => document.cookie.split('; ').find(value => value.startsWith('akwaaba_csrf='))?.split('=')[1]
export class ApiError extends Error { constructor(message: string, public status: number) { super(message) } }
export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers)
  if (init.body) headers.set('Content-Type', 'application/json')
  const token = csrfToken()
  if (token && !['GET', 'HEAD'].includes(init.method || 'GET')) headers.set('X-CSRF-Token', token)
  try {
    const response = await fetch(`${baseUrl}${path}`, { ...init, headers, credentials: 'include' })
    const payload = await response.json() as ApiResponse<T>
    if (!response.ok || !payload.success) throw new ApiError(payload.message || 'Request failed', response.status)
    return payload.data
  } catch (error) {
    if (error instanceof ApiError) throw error
    throw new ApiError('Unable to reach the service. Please try again.', 0)
  }
}
