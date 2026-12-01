import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router'
import { me } from '../api/authApi'

function RequireAuth() {
  const [status, setStatus] = useState<'loading' | 'ok' | 'refused'>('loading')

  useEffect(() => {
    me()
      .then(() => setStatus('ok'))
      .catch(() => setStatus('refused'))
  }, [])

  if (status === 'loading') return <p>Chargement…</p>
  if (status === 'refused') return <Navigate to="/connexion" />
  return <Outlet />
}

export default RequireAuth