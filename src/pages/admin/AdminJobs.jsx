import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

const empty = { title: '', department: '', job_type: 'Full-time', deadline: '', description: '', status: 'open' }

export default function AdminJobs() {
  const [jobs, setJobs] = useState([])
  const [form, setForm] = useState(empty)
  const [editingId, setEditingId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')

  async function load() {
    if (!supabase) return
    const { data } = await supabase.from('jobs').select('*').order('created_at', { ascending: false })
    setJobs(data || [])
  }

  useEffect(() => { load() }, [])

  async function save(e) {
    e.preventDefault()
    if (!supabase) return
    setSaving(true)
    setMsg('')
    const payload = { ...form }
    const { error } = editingId
      ? await supabase.from('jobs').update(payload).eq('id', editingId)
      : await supabase.from('jobs').insert(payload)
    setSaving(false)
    if (error) { setMsg(error.message); return }
    setForm(empty); setEditingId(null); setMsg('Saved.')
    load()
  }

  async function remove(id) {
    if (!supabase || !confirm('Delete this job?')) return
    await supabase.from('jobs').delete().eq('id', id)
    load()
  }

  function edit(job) {
    setEditingId(job.id)
    setForm({ title: job.title || '', department: job.department || '', job_type: job.job_type || 'Full-time', deadline: job.deadline || '', description: job.description || '', status: job.status || 'open' })
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-900 mb-4">Job Vacancies</h1>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <form onSubmit={save} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-3">
          <h2 className="font-semibold text-blue-900">{editingId ? 'Edit vacancy' : 'Add vacancy'}</h2>
          {msg && <p className="text-sm text-blue-700">{msg}</p>}
          <input className="w-full border rounded-xl px-3 py-2 text-sm" placeholder="Job title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
          <input className="w-full border rounded-xl px-3 py-2 text-sm" placeholder="Department" value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} />
          <input className="w-full border rounded-xl px-3 py-2 text-sm" placeholder="Type (e.g. Full-time)" value={form.job_type} onChange={e => setForm({ ...form, job_type: e.target.value })} />
          <input className="w-full border rounded-xl px-3 py-2 text-sm" placeholder="Deadline" value={form.deadline} onChange={e => setForm({ ...form, deadline: e.target.value })} />
          <select className="w-full border rounded-xl px-3 py-2 text-sm" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
            <option value="open">Open</option>
            <option value="closed">Closed</option>
          </select>
          <textarea className="w-full border rounded-xl px-3 py-2 text-sm min-h-28" placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          <div className="flex gap-2">
            <button disabled={saving} className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold">{saving ? 'Saving...' : (editingId ? 'Update' : 'Publish')}</button>
            {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(empty) }} className="px-4 py-2 bg-gray-100 rounded-xl text-sm">Cancel</button>}
          </div>
        </form>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-semibold text-blue-900 mb-3">Published vacancies</h2>
          <div className="space-y-3">
            {jobs.map(job => (
              <div key={job.id} className="border border-gray-100 rounded-xl p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{job.title}</p>
                    <p className="text-xs text-gray-500">{job.department} · {job.job_type} · {job.status}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => edit(job)} className="text-xs text-blue-700 font-medium">Edit</button>
                    <button onClick={() => remove(job.id)} className="text-xs text-red-600 font-medium">Delete</button>
                  </div>
                </div>
              </div>
            ))}
            {jobs.length === 0 && <p className="text-sm text-gray-500">No vacancies yet.</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
