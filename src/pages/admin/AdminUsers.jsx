import { useEffect, useState } from 'react'
import { ShieldCheck, UserCheck, UserX, RefreshCw, AlertCircle } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../lib/auth'

const ROLES = [
  { value: 'super_admin', label: 'Super Admin', desc: 'Full control: users, roles, all sections' },
  { value: 'admin', label: 'Admin', desc: 'Manage all hospital system sections' },
  { value: 'hr', label: 'HR / Recruitment', desc: 'Jobs and job applications' },
  { value: 'receptionist', label: 'Receptionist', desc: 'Enquiries and appointment requests' },
  { value: 'content_manager', label: 'Content Manager', desc: 'News and services' },
]

export default function AdminUsers() {
  const { user, isSuperAdmin } = useAuth()
  const [rows, setRows] = useState([])
  const [edits, setEdits] = useState({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function load() {
    if (!supabase || !isSuperAdmin) {
      setLoading(false)
      return
    }
    setLoading(true)
    setError('')
    const { data, error: err } = await supabase
      .from('profiles')
      .select('id, email, full_name, role, is_active, created_at')
      .order('created_at', { ascending: true })
    if (err) {
      setError(err.message)
    } else {
      setRows(data || [])
      setEdits(Object.fromEntries((data || []).map((r) => [r.id, {
        full_name: r.full_name || '',
        role: r.role,
        is_active: r.is_active !== false,
      }])))
    }
    setLoading(false)
  }

  useEffect(() => { load() }, [isSuperAdmin])

  function updateEdit(id, field, value) {
    setEdits((prev) => ({ ...prev, [id]: { ...prev[id], [field]: value } }))
  }

  async function save(id) {
    setSaving(id)
    setMessage('')
    setError('')
    const { error: err } = await supabase
      .from('profiles')
      .update({
        full_name: edits[id].full_name,
        role: edits[id].role,
        is_active: edits[id].is_active,
      })
      .eq('id', id)
    setSaving(null)
    if (err) {
      setError(err.message)
      return
    }
    setMessage('User updated successfully.')
    await load()
  }

  if (!isSuperAdmin) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h1 className="text-2xl font-bold text-blue-900 mb-2">Access restricted</h1>
        <p className="text-sm text-gray-600">Only the Super Admin can manage users and roles.</p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-blue-900 mb-1">Users &amp; Roles</h1>
          <p className="text-gray-500 text-sm">Assign staff roles and control access to the hospital system.</p>
        </div>
        <button
          onClick={load}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-blue-50"
        >
          <RefreshCw size={15} /> Refresh
        </button>
      </div>

      {message && <div className="mb-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 text-sm">{message}</div>}
      {error && <div className="mb-4 rounded-xl bg-red-50 border border-red-200 text-red-800 px-4 py-3 text-sm flex items-center gap-2"><AlertCircle size={16} /> {error}</div>}

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
        <h2 className="font-semibold text-blue-900 mb-2 flex items-center gap-2"><ShieldCheck size={18} /> Roles</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ROLES.map((r) => (
            <div key={r.value} className="rounded-xl border border-blue-50 bg-blue-50/40 p-3">
              <p className="font-semibold text-blue-900 text-sm">{r.label}</p>
              <p className="text-xs text-gray-500 mt-1">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-blue-900">Staff accounts ({rows.length})</h2>
        </div>
        {loading ? (
          <p className="p-6 text-sm text-gray-500">Loading users...</p>
        ) : rows.length === 0 ? (
          <p className="p-6 text-sm text-gray-500">No profiles found yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase tracking-wider text-gray-500">
                <tr>
                  <th className="px-5 py-3">Name</th>
                  <th className="px-5 py-3">Email</th>
                  <th className="px-5 py-3">Role</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {rows.map((row) => {
                  const edit = edits[row.id] || {}
                  const isSelf = row.id === user?.id
                  const changed =
                    edit.full_name !== (row.full_name || '') ||
                    edit.role !== row.role ||
                    edit.is_active !== (row.is_active !== false)
                  return (
                    <tr key={row.id} className="align-top">
                      <td className="px-5 py-4">
                        <input
                          value={edit.full_name || ''}
                          onChange={(e) => updateEdit(row.id, 'full_name', e.target.value)}
                          placeholder="Full name"
                          className="w-full border border-gray-200 rounded-lg px-2.5 py-1.5 text-sm"
                        />
                        {isSelf && <p className="text-xs text-blue-600 mt-1">This is you</p>}
                      </td>
                      <td className="px-5 py-4 text-gray-600 break-all">{row.email}</td>
                      <td className="px-5 py-4">
                        <select
                          value={edit.role || 'receptionist'}
                          onChange={(e) => updateEdit(row.id, 'role', e.target.value)}
                          disabled={isSelf}
                          className="border border-gray-200 rounded-lg px-2.5 py-1.5 text-sm bg-white disabled:bg-gray-100"
                        >
                          {ROLES.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
                        </select>
                      </td>
                      <td className="px-5 py-4">
                        <button
                          type="button"
                          disabled={isSelf}
                          onClick={() => updateEdit(row.id, 'is_active', !edit.is_active)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold disabled:opacity-60 ${
                            edit.is_active ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                          }`}
                        >
                          {edit.is_active ? <UserCheck size={14} /> : <UserX size={14} />}
                          {edit.is_active ? 'Active' : 'Disabled'}
                        </button>
                      </td>
                      <td className="px-5 py-4">
                        <button
                          onClick={() => save(row.id)}
                          disabled={!changed || saving === row.id}
                          className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-lg text-xs font-semibold"
                        >
                          {saving === row.id ? 'Saving...' : 'Save'}
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="mt-6 bg-blue-50 border border-blue-100 rounded-2xl p-5">
        <h2 className="font-semibold text-blue-900 mb-2">How to add a new staff member</h2>
        <ol className="text-sm text-gray-600 space-y-2 list-decimal pl-5">
          <li>In Supabase Dashboard → <span className="font-medium">Authentication → Users</span>, click <span className="font-medium">Add user</span> and enter their email and password.</li>
          <li>Come back here and click <span className="font-medium">Refresh</span>.</li>
          <li>Set their full name, role, and active status, then click <span className="font-medium">Save</span>.</li>
        </ol>
        <p className="text-xs text-blue-700 mt-3">New staff accounts can only access the sections allowed for their role.</p>
      </div>
    </div>
  )
}
