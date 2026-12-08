import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import logo from '../assets/logo.jpeg'

const mainLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Departments', to: '/departments' },
  { label: 'Doctors', to: '/doctors' },
  { label: 'Services', to: '/services' },
  { label: 'News', to: '/news' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // On non-home pages always show solid navbar
  const solid = !isHome || scrolled

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      solid
        ? 'bg-white/97 backdrop-blur-xl shadow-lg shadow-blue-900/8 border-b border-blue-50'
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-xl overflow-hidden shadow-lg shadow-blue-600/20 group-hover:shadow-blue-600/40 transition-shadow ring-2 ring-white/20">
            <img src={logo} alt="CuraNova Logo" className="w-full h-full object-cover" />
          </div>
          <div className="leading-tight">
            <span className={`font-bold text-base tracking-tight block transition-colors ${solid ? 'text-blue-900' : 'text-white'}`}>
              CuraNova
            </span>
            <span className={`text-xs font-medium transition-colors ${solid ? 'text-blue-400' : 'text-blue-200'}`}>
              Hospital
            </span>
          </div>
        </NavLink>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-0.5">
          {mainLinks.map(({ label, to }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? solid ? 'text-blue-600 bg-blue-50' : 'text-white bg-white/15'
                      : solid ? 'text-gray-600 hover:text-blue-700 hover:bg-blue-50' : 'text-white/85 hover:text-white hover:bg-white/10'
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
          <li className="flex gap-2 ml-2">
            <NavLink
              to="/appointment"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:-translate-y-0.5"
            >
              Book Appointment
            </NavLink>
            <NavLink
              to="/login"
              className={`px-4 py-2.5 text-sm font-semibold rounded-xl border transition-all ${
                solid
                  ? 'border-blue-200 text-blue-700 hover:bg-blue-50'
                  : 'border-white/30 text-white hover:bg-white/10'
              }`}
            >
              Login
            </NavLink>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          className={`lg:hidden p-2 rounded-lg transition-colors ${solid ? 'text-blue-900' : 'text-white'}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-blue-50 px-6 py-4 flex flex-col gap-1 shadow-xl">
          {mainLinks.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `px-4 py-3 rounded-xl font-medium transition-colors text-sm ${
                  isActive ? 'text-blue-700 bg-blue-50' : 'text-gray-700 hover:text-blue-700 hover:bg-blue-50'
                }`
              }
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}
          <div className="flex gap-2 mt-2">
            <NavLink
              to="/appointment"
              className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl font-semibold text-sm text-center hover:bg-blue-700 transition-colors"
              onClick={() => setOpen(false)}
            >
              Book Appointment
            </NavLink>
            <NavLink
              to="/login"
              className="flex-1 px-4 py-3 border border-blue-200 text-blue-700 rounded-xl font-semibold text-sm text-center hover:bg-blue-50 transition-colors"
              onClick={() => setOpen(false)}
            >
              Login
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  )
}
