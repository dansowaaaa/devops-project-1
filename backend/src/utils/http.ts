export class AppError extends Error {
  constructor(public status: number, message: string) { super(message) }
}
export const publicUser = (user: { id: string; name: string; email: string }) => ({ id: user.id, name: user.name, email: user.email })
