import { NavLink } from 'react-router-dom'
import logo from '../assets/logo.jpeg'

const footerLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Departments', to: '/departments' },
  { label: 'Doctors', to: '/doctors' },
  { label: 'Services', to: '/services' },
  { label: 'Appointment', to: '/appointment' },
  { label: 'Careers', to: '/careers' },
  { label: 'News', to: '/news' },
  { label: 'Contact', to: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-gray-400 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl overflow-hidden ring-2 ring-white/10 shadow-lg">
                <img src={logo} alt="CuraNova Logo" className="w-full h-full object-cover" />
              </div>
              <div className="leading-tight">
                <span className="text-white font-bold text-base block">CuraNova Hospital</span>
                <span className="text-gray-500 text-xs">Kitara, Wakiso District</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-500 max-w-xs">
              Providing accessible, affordable and quality healthcare services to the people of Uganda and beyond.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.map(({ label, to }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    className="text-sm text-gray-500 hover:text-white transition-colors"
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Contact</h4>
            <div className="space-y-2 text-sm">
              <p className="text-gray-500">Kitara, Wakiso District (Kampala–Entebbe Highway), Uganda</p>
              <a href="tel:+256746431489" className="block text-gray-500 hover:text-white transition-colors">
                0746 431 489
              </a>
              <a href="tel:+256790466559" className="block text-gray-500 hover:text-white transition-colors">
                0790 466 559
              </a>
              <a href="mailto:info@curanovahospital.com" className="block text-gray-500 hover:text-white transition-colors">
                info@curanovahospital.com
              </a>
              <p className="text-blue-500 font-medium text-xs mt-3">Open 24 hours, 7 days a week</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 mt-10 pt-6 text-center">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} CuraNova Hospital. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
