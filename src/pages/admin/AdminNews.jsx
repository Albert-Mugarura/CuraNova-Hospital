import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

const empty = { title: '', category: 'Announcement', excerpt: '', content: '', published: true }

export default function AdminNews() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState(empty)
  const [editingId, setEditingId] = useState(null)

  async function load() {
    if (!supabase) return
    const { data } = await supabase.from('news').select('*').order('created_at', { ascending: false })
    setItems(data || [])
  }
  useEffect(() => { load() }, [])

  async function save(e) {
    e.preventDefault()
    if (!supabase) return
    const payload = { ...form }
    const { error } = editingId ? await supabase.from('news').update(payload).eq('id', editingId) : await supabase.from('news').insert(payload)
    if (error) return alert(error.message)
    setForm(empty); setEditingId(null); load()
  }
  async function remove(id) { if (!supabase || !confirm('Delete this post?')) return; await supabase.from('news').delete().eq('id', id); load() }
  function edit(n) { setEditingId(n.id); setForm({ title: n.title||'', category: n.category||'Announcement', excerpt: n.excerpt||'', content: n.content||'', published: !!n.published }) }

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-900 mb-4">News & Announcements</h1>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <form onSubmit={save} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-3">
          <h2 className="font-semibold text-blue-900">{editingId ? 'Edit post' : 'Add post'}</h2>
          <input className="w-full border rounded-xl px-3 py-2 text-sm" placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
          <input className="w-full border rounded-xl px-3 py-2 text-sm" placeholder="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
          <textarea className="w-full border rounded-xl px-3 py-2 text-sm min-h-20" placeholder="Excerpt" value={form.excerpt} onChange={e => setForm({ ...form, excerpt: e.target.value })} />
          <textarea className="w-full border rounded-xl px-3 py-2 text-sm min-h-28" placeholder="Full content" value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} />
          <label className="flex items-center gap-2 text-sm text-gray-600"><input type="checkbox" checked={form.published} onChange={e => setForm({ ...form, published: e.target.checked })} /> Published</label>
          <div className="flex gap-2"><button className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold">{editingId ? 'Update' : 'Publish'}</button>{editingId && <button type="button" onClick={()=>{setEditingId(null);setForm(empty)}} className="px-4 py-2 bg-gray-100 rounded-xl text-sm">Cancel</button>}</div>
        </form>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-3">
          <h2 className="font-semibold text-blue-900">Posts</h2>
          {items.map(n => (
            <div key={n.id} className="border border-gray-100 rounded-xl p-4">
              <div className="flex justify-between gap-3"><div><p className="font-semibold text-sm text-gray-900">{n.title}</p><p className="text-xs text-gray-500">{n.category} · {n.published ? 'Published' : 'Draft'}</p></div><div className="flex gap-2"><button onClick={()=>edit(n)} className="text-xs text-blue-700 font-medium">Edit</button><button onClick={()=>remove(n.id)} className="text-xs text-red-600 font-medium">Delete</button></div></div>
            </div>
          ))}
          {items.length === 0 && <p className="text-sm text-gray-500">No posts yet.</p>}
        </div>
      </div>
    </div>
  )
}
