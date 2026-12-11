import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../lib/auth'

export default function AdminSettings() {
  const { profile } = useAuth()
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')
  const [saving, setSaving] = useState(false)

  async function changePassword(e) {
    e.preventDefault()
    if (!supabase) return
    setSaving(true); setMsg('')
    const { error } = await supabase.auth.updateUser({ password })
    setSaving(false)
    setMsg(error ? error.message : 'Password updated.')
    if (!error) setPassword('')
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-900 mb-4">Settings</h1>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-semibold text-blue-900 mb-3">Admin account</h2>
          <p className="text-sm text-gray-600"><span className="font-medium text-gray-700">Email:</span> {profile?.email || 'info@curanovahospital.com'}</p>
          <p className="text-sm text-gray-600 mt-2"><span className="font-medium text-gray-700">Role:</span> {profile?.role || 'admin'}</p>
          <p className="text-xs text-gray-500 mt-4">Only authorised admins can access the admin portal. Add more admins in Supabase Auth + profiles table when needed.</p>
        </div>

        <form onSubmit={changePassword} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-3">
          <h2 className="font-semibold text-blue-900">Change password</h2>
          {msg && <p className="text-sm text-blue-700">{msg}</p>}
          <input type="password" className="w-full border rounded-xl px-3 py-2 text-sm" placeholder="New password" value={password} onChange={e => setPassword(e.target.value)} required minLength={8} />
          <button disabled={saving} className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold">{saving ? 'Saving...' : 'Update password'}</button>
        </form>
      </div>
    </div>
  )
}
