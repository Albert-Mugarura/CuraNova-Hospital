import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function AdminEnquiries() {
  const [items, setItems] = useState([])

  useEffect(() => {
    async function load() {
      if (!supabase) return
      const { data } = await supabase.from('enquiries').select('*').order('created_at', { ascending: false })
      setItems(data || [])
    }
    load()
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-900 mb-4">Contact Enquiries</h1>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-3">
        {items.map((q) => (
          <div key={q.id} className="border border-gray-100 rounded-xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <p className="font-semibold text-sm text-gray-900">{q.name} <span className="text-gray-400 font-normal">({q.email})</span></p>
              <p className="text-xs text-gray-400">{q.phone || ''}</p>
            </div>
            <p className="text-xs text-blue-700 font-medium mb-1">{q.subject || 'General enquiry'}</p>
            <p className="text-sm text-gray-600">{q.message}</p>
          </div>
        ))}
        {items.length === 0 && <p className="text-sm text-gray-500">No enquiries yet.</p>}
      </div>
    </div>
  )
}
