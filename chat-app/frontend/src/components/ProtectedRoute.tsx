import { Navigate, Outlet } from 'react-router-dom'
import { getStoredUsername } from '../lib/username'

export default function ProtectedRoute() {
  const username = getStoredUsername()

  if (!username) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}
