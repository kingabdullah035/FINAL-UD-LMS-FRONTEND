import { useEffect, useState, type ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { me } from '../lib/auth'

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const loc = useLocation()
  const [status, setStatus] = useState<'loading'|'in'|'out'>('loading')

  useEffect(() => {
    (async () => {
      try {
        const res = await me()
        setStatus(res.authenticated ? 'in' : 'out')
      } catch {
        setStatus('out')
      }
    })()
  }, [])

  if (status === 'loading') return <div style={{ padding: 24 }}>Checking login…</div>
  if (status === 'out') return <Navigate to="/auth" state={{ from: loc.pathname }} replace />
  return <>{children}</>
}
