import { Navigate } from 'react-router-dom'
import { useAuth } from '../lib/auth'

const STAFF_ROLES = ['super_admin', 'admin', 'hr', 'receptionist', 'content_manager']

export default function ProtectedRoute({ children, roles }) {
  const { user, profile, loading, configured } = useAuth()

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading...</div>
  }

  if (!configured) {
    return <Navigate to="/login" replace />
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (!profile) {
    return <div className="min-h-screen flex items-center justify-center text-gray-600 px-6 text-center">Your account is signed in but has no profile yet. Ask the Super Admin to add your profile in the system.</div>
  }

  if (profile.is_active === false) {
    return <div className="min-h-screen flex items-center justify-center text-gray-600 px-6 text-center">Your account is disabled. Contact the Super Admin.</div>
  }

  const allowed = roles && roles.length > 0 ? roles : STAFF_ROLES
  if (!allowed.includes(profile.role)) {
    return <Navigate to="/admin" replace />
  }

  return children
}
