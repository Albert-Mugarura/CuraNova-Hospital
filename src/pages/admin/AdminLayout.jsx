import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Briefcase, FileText, Mail, Newspaper, Settings, LogOut, Stethoscope, Users } from 'lucide-react'
import { useAuth } from '../../lib/auth'

const ALL = ['super_admin', 'admin', 'hr', 'receptionist', 'content_manager']

const links = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true, roles: ALL },
  { to: '/admin/jobs', label: 'Job Vacancies', icon: Briefcase, roles: ['super_admin', 'admin', 'hr'] },
  { to: '/admin/applications', label: 'Applications', icon: FileText, roles: ['super_admin', 'admin', 'hr'] },
  { to: '/admin/enquiries', label: 'Enquiries', icon: Mail, roles: ['super_admin', 'admin', 'receptionist'] },
  { to: '/admin/news', label: 'News', icon: Newspaper, roles: ['super_admin', 'admin', 'content_manager'] },
  { to: '/admin/services', label: 'Services', icon: Stethoscope, roles: ['super_admin', 'admin', 'content_manager'] },
  { to: '/admin/users', label: 'Users & Roles', icon: Users, roles: ['super_admin'] },
  { to: '/admin/settings', label: 'Settings', icon: Settings, roles: ALL },
]

const roleLabels = {
  super_admin: 'Super Admin',
  admin: 'Admin',
  hr: 'HR / Recruitment',
  receptionist: 'Receptionist',
  content_manager: 'Content Manager',
}

export default function AdminLayout() {
  const { profile, role, signOut } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await signOut()
    navigate('/login', { replace: true })
  }

  const visibleLinks = links.filter((l) => l.roles.includes(role))

  return (
    <div className="min-h-screen bg-slate-100 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 px-3 mb-3">Hospital System</p>
              <nav className="space-y-1">
                {visibleLinks.map(({ to, label, icon: Icon, end }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={end}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-700'
                      }`
                    }
                  >
                    <Icon size={17} />
                    {label}
                  </NavLink>
                ))}
              </nav>
              <div className="mt-6 pt-4 border-t border-gray-100">
                <p className="px-3 text-xs font-semibold text-blue-700">{roleLabels[role] || role || 'Staff'}</p>
                <p className="px-3 text-xs text-gray-500 mt-1 mb-3 break-all">{profile?.email || 'Staff'}</p>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut size={17} /> Log out
                </button>
              </div>
            </div>
          </aside>

          <main className="flex-1 min-w-0">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
