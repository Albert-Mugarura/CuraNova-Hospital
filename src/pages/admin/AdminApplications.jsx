import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

const statuses = ['New', 'Shortlisted', 'Interview', 'Rejected']

export default function AdminApplications() {
  const [apps, setApps] = useState([])
  const [selected, setSelected] = useState(null)

  async function load() {
    if (!supabase) return
    const { data } = await supabase.from('applications').select('*').order('created_at', { ascending: false })
    setApps(data || [])
  }

  useEffect(() => { load() }, [])

  async function updateStatus(id, status) {
    if (!supabase) return
    await supabase.from('applications').update({ status }).eq('id', id)
    setApps((prev) => prev.map((a) => a.id === id ? { ...a, status } : a))
    setSelected((s) => s?.id === id ? { ...s, status } : s)
  }

  async function download(path) {
    if (!supabase || !path) return
    const { data } = await supabase.storage.from('applications').createSignedUrl(path, 300)
    if (data?.signedUrl) window.open(data.signedUrl, '_blank')
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-900 mb-4">Job Applications</h1>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-semibold text-blue-900 mb-3">Applications</h2>
          <div className="space-y-3">
            {apps.map((a) => (
              <button key={a.id} onClick={() => setSelected(a)} className={`w-full text-left border rounded-xl p-4 ${selected?.id === a.id ? 'border-blue-400 bg-blue-50' : 'border-gray-100'}`}>
                <p className="font-semibold text-sm text-gray-900">{a.full_name}</p>
                <p className="text-xs text-gray-500">{a.position} · {a.status || 'New'}</p>
                <p className="text-xs text-gray-400 mt-1">{a.email}</p>
              </button>
            ))}
            {apps.length === 0 && <p className="text-sm text-gray-500">No applications yet.</p>}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-semibold text-blue-900 mb-3">Application details</h2>
          {!selected ? (
            <p className="text-sm text-gray-500">Select an application.</p>
          ) : (
            <div className="space-y-3 text-sm">
              <p><span className="font-medium text-gray-700">Name:</span> {selected.full_name}</p>
              <p><span className="font-medium text-gray-700">Email:</span> {selected.email}</p>
              <p><span className="font-medium text-gray-700">Phone:</span> {selected.phone}</p>
              <p><span className="font-medium text-gray-700">Position:</span> {selected.position}</p>
              <p><span className="font-medium text-gray-700">Qualifications:</span> {selected.qualifications}</p>
              <p><span className="font-medium text-gray-700">Experience:</span> {selected.experience}</p>
              <p><span className="font-medium text-gray-700">Cover letter:</span> {selected.cover_letter || '—'}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {selected.cv_path && <button onClick={() => download(selected.cv_path)} className="px-3 py-2 bg-blue-50 text-blue-700 rounded-lg text-xs font-medium">Download CV</button>}
                {selected.documents_path && <button onClick={() => download(selected.documents_path)} className="px-3 py-2 bg-blue-50 text-blue-700 rounded-lg text-xs font-medium">Download Documents</button>}
              </div>
              <div className="pt-2">
                <label className="block text-xs font-medium text-gray-500 mb-1">Status</label>
                <select value={selected.status || 'New'} onChange={(e) => updateStatus(selected.id, e.target.value)} className="border rounded-xl px-3 py-2 text-sm">
                  {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
