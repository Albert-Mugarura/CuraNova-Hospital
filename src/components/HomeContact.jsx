import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function HomeContact() {
  return (
    <section className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 opacity-10" style={{backgroundImage:'radial-gradient(circle at 20% 50%, #3b82f6 0%, transparent 50%)'}} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

          <div>
            <span className="section-tag-light">Contact Us</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">Ready to visit us?</h2>
            <p className="text-blue-200 mb-7 leading-relaxed">
              We are open 24 hours a day, 7 days a week. Walk in or book an appointment online.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/appointment"
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-600/30 hover:-translate-y-0.5"
              >
                Book Appointment <ArrowRight size={16} />
              </Link>
              <Link
                to="/contact"
                className="flex items-center gap-2 px-6 py-3 glass text-white font-semibold rounded-xl hover:bg-white/15 transition-all"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { Icon: Phone, label: 'Call Us', value: '0746 431 489 / 0790 466 559', href: 'tel:+256746431489' },
              { Icon: Mail, label: 'Email', value: 'info@curanovahospital.com', href: 'mailto:info@curanovahospital.com' },
              { Icon: MapPin, label: 'Location', value: 'Kitara, Wakiso District', href: null },
            ].map(({ Icon, label, value, href }) => (
              <div key={label} className="glass rounded-2xl p-5 group hover:bg-white/14 transition-all">
                <div className="w-9 h-9 rounded-lg bg-blue-600/70 flex items-center justify-center mb-3 icon-glow">
                  <Icon size={16} className="text-white" />
                </div>
                <p className="text-blue-300 text-xs font-semibold uppercase tracking-wider mb-1">{label}</p>
                {href
                  ? <a href={href} className="text-white text-sm font-medium hover:text-blue-200 transition-colors break-all">{value}</a>
                  : <p className="text-white text-sm font-medium">{value}</p>
                }
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
