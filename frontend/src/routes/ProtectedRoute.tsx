import { ReactNode } from 'react'
import { useAuth } from '../hooks/useAuth'
export function ProtectedRoute({ children }: { children: ReactNode }) { const { user, loading } = useAuth(); if (loading) return <div className="app-loading">Restoring your Dansowaa session…</div>; return user ? <>{children}</> : null }
