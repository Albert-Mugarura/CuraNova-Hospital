import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { User, Shield, Eye, EyeOff } from 'lucide-react'
import logo from '../assets/logo.jpeg'
import { useAuth } from '../lib/auth'

export default function LoginPage() {
  const [role, setRole] = useState('admin')
  const [showPass, setShowPass] = useState(false)
  const [email, setEmail] = useState('info@curanovahospital.com')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { signIn, user, isAdmin, configured, loading } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!loading && user && isAdmin) {
      navigate('/admin', { replace: true })
    }
  }, [loading, user, isAdmin, navigate])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!configured) {
      setError('Admin login is not connected yet. Please configure Supabase first.')
      return
    }
    if (role !== 'admin') {
      setError('Patient portal login is not active yet. Please use Admin Login.')
      return
    }

    setSubmitting(true)
    try {
      await signIn(email.trim(), password)
      navigate('/admin', { replace: true })
    } catch (err) {
      setError(err.message || 'Login failed. Check your email and password.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 flex items-center justify-center px-4 py-20">
      <div className="glow-orb w-96 h-96 bg-blue-500/15 top-0 left-1/4 fixed" />
      <div className="glow-orb w-64 h-64 bg-blue-700/20 bottom-1/4 right-1/4 fixed" />

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-xl ring-2 ring-white/20">
              <img src={logo} alt="CuraNova Logo" className="w-full h-full object-cover" />
            </div>
            <div className="text-left">
              <span className="text-white font-bold text-xl block">CuraNova</span>
              <span className="text-blue-300 text-sm">Hospital Portal</span>
            </div>
          </Link>
        </div>

        <div className="glass rounded-3xl p-8 shadow-2xl">
          <div className="flex gap-2 mb-8 bg-white/5 rounded-xl p-1">
            <button
              onClick={() => setRole('patient')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                role === 'patient'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'text-blue-200 hover:text-white'
              }`}
            >
              <User size={16} /> Patient Login
            </button>
            <button
              onClick={() => setRole('admin')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                role === 'admin'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'text-blue-200 hover:text-white'
              }`}
            >
              <Shield size={16} /> Admin Login
            </button>
          </div>

          <h2 className="text-white font-bold text-xl mb-1">
            {role === 'patient' ? 'Patient Portal' : 'Administrator Portal'}
          </h2>
          <p className="text-blue-300 text-sm mb-7">
            {role === 'patient'
              ? 'Access your appointments, records and test results.'
              : 'Manage hospital operations, vacancies, enquiries and website content.'}
          </p>

          {!configured && role === 'admin' && (
            <div className="mb-4 rounded-xl border border-amber-300/30 bg-amber-400/10 px-4 py-3 text-amber-100 text-xs leading-relaxed">
              Supabase is not configured yet. Add <span className="font-semibold">VITE_SUPABASE_URL</span> and <span className="font-semibold">VITE_SUPABASE_ANON_KEY</span> to connect the admin portal.
            </div>
          )}

          {error && (
            <div className="mb-4 rounded-xl border border-red-300/30 bg-red-400/10 px-4 py-3 text-red-100 text-xs leading-relaxed">
              {error}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="text-blue-200 text-xs font-semibold uppercase tracking-wider block mb-2">
                {role === 'patient' ? 'Patient ID or Email' : 'Admin Email'}
              </label>
              <input
                type={role === 'admin' ? 'email' : 'text'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={role === 'patient' ? 'Enter your ID or email' : 'info@curanovahospital.com'}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-blue-300/50 focus:outline-none focus:border-blue-400 focus:bg-white/15 transition-all text-sm"
              />
            </div>

            <div>
              <label className="text-blue-200 text-xs font-semibold uppercase tracking-wider block mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 pr-12 text-white placeholder-blue-300/50 focus:outline-none focus:border-blue-400 focus:bg-white/15 transition-all text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-300 hover:text-white transition-colors"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition-all shadow-xl shadow-blue-600/30 hover:shadow-blue-500/50 hover:-translate-y-0.5 text-sm mt-2"
            >
              {submitting ? 'Signing in...' : (role === 'patient' ? 'Sign In to Patient Portal' : 'Sign In to Admin Portal')}
            </button>
          </form>

          {role === 'patient' && (
            <p className="text-center text-blue-300 text-xs mt-6">
              Patient portal access will be provided by the hospital.
            </p>
          )}
        </div>

        <p className="text-center text-blue-400 text-xs mt-6">
          <Link to="/" className="hover:text-white transition-colors">Back to main website</Link>
        </p>
      </div>
    </div>
  )
}
