import { useEffect, useState } from 'react'
import { Briefcase, FileText, Mail, Newspaper } from 'lucide-react'
import { supabase } from '../../lib/supabase'

export default function AdminDashboard() {
  const [counts, setCounts] = useState({ jobs: 0, applications: 0, enquiries: 0, news: 0 })

  useEffect(() => {
    async function load() {
      if (!supabase) return
      const [jobs, applications, enquiries, news] = await Promise.all([
        supabase.from('jobs').select('id', { count: 'exact', head: true }),
        supabase.from('applications').select('id', { count: 'exact', head: true }),
        supabase.from('enquiries').select('id', { count: 'exact', head: true }),
        supabase.from('news').select('id', { count: 'exact', head: true }),
      ])
      setCounts({
        jobs: jobs.count || 0,
        applications: applications.count || 0,
        enquiries: enquiries.count || 0,
        news: news.count || 0,
      })
    }
    load()
  }, [])

  const cards = [
    { label: 'Job Vacancies', value: counts.jobs, icon: Briefcase, color: 'bg-blue-600' },
    { label: 'Applications', value: counts.applications, icon: FileText, color: 'bg-emerald-600' },
    { label: 'Enquiries', value: counts.enquiries, icon: Mail, color: 'bg-amber-600' },
    { label: 'News Posts', value: counts.news, icon: Newspaper, color: 'bg-violet-600' },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-900 mb-2">Dashboard</h1>
      <p className="text-gray-500 text-sm mb-6">Manage CuraNova Hospital website content and applications.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className={`w-11 h-11 rounded-xl ${color} flex items-center justify-center mb-4`}>
              <Icon size={20} className="text-white" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            <p className="text-sm text-gray-500">{label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="font-semibold text-blue-900 mb-2">Admin responsibilities</h2>
        <ul className="text-sm text-gray-600 space-y-2 list-disc pl-5">
          <li>Manage job vacancies and review applications.</li>
          <li>Publish and update hospital news and announcements.</li>
          <li>Update services, departments, and hospital information.</li>
          <li>View and respond to contact enquiries.</li>
          <li>Manage admin accounts and keep login secure.</li>
        </ul>
      </div>
    </div>
  )
}
