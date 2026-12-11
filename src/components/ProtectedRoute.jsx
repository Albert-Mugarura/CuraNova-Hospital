import { Navigate } from 'react-router-dom'
import { useAuth } from '../lib/auth'

export default function ProtectedRoute({ children }) {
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
    return <div className="min-h-screen flex items-center justify-center text-gray-600 px-6 text-center">Your account is signed in but has no admin profile yet. Add a row in the <span className="font-semibold">&nbsp;profiles&nbsp;</span> table with role = admin.</div>
  }

  if (profile.role !== 'admin') {
    return <Navigate to="/login" replace />
  }

  return children
}
