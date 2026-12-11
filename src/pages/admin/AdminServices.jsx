import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

const empty = { name: '', description: '' }

export default function AdminServices() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState(empty)
  const [editingId, setEditingId] = useState(null)

  async function load() { if (!supabase) return; const { data } = await supabase.from('services').select('*').order('created_at', { ascending: false }); setItems(data || []) }
  useEffect(() => { load() }, [])
  async function save(e) { e.preventDefault(); if (!supabase) return; const payload = { ...form }; const { error } = editingId ? await supabase.from('services').update(payload).eq('id', editingId) : await supabase.from('services').insert(payload); if (error) return alert(error.message); setForm(empty); setEditingId(null); load() }
  async function remove(id) { if (!supabase || !confirm('Delete this service?')) return; await supabase.from('services').delete().eq('id', id); load() }

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-900 mb-4">Services</h1>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <form onSubmit={save} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-3">
          <h2 className="font-semibold text-blue-900">{editingId ? 'Edit service' : 'Add service'}</h2>
          <input className="w-full border rounded-xl px-3 py-2 text-sm" placeholder="Service name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <textarea className="w-full border rounded-xl px-3 py-2 text-sm min-h-28" placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          <div className="flex gap-2"><button className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold">{editingId ? 'Update' : 'Save'}</button>{editingId && <button type="button" onClick={()=>{setEditingId(null);setForm(empty)}} className="px-4 py-2 bg-gray-100 rounded-xl text-sm">Cancel</button>}</div>
        </form>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-3">
          <h2 className="font-semibold text-blue-900">Services list</h2>
          {items.map(s => (
            <div key={s.id} className="border border-gray-100 rounded-xl p-4 flex justify-between gap-3"><div><p className="font-semibold text-sm text-gray-900">{s.name}</p><p className="text-xs text-gray-500 mt-1">{s.description}</p></div><div className="flex gap-2"><button onClick={()=>{setEditingId(s.id);setForm({name:s.name||'',description:s.description||''})}} className="text-xs text-blue-700 font-medium">Edit</button><button onClick={()=>remove(s.id)} className="text-xs text-red-600 font-medium">Delete</button></div></div>
          ))}
          {items.length === 0 && <p className="text-sm text-gray-500">No services yet.</p>}
        </div>
      </div>
    </div>
  )
}
