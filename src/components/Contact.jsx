import { Phone, Mail, MapPin, Clock } from 'lucide-react'

const contactInfo = [
  { Icon: Phone, label: 'Phone', value: '0746 431 489', href: 'tel:+256746431489' },
  { Icon: Phone, label: 'Phone', value: '0790 466 559', href: 'tel:+256790466559' },
  { Icon: Mail, label: 'Email', value: 'info@curanovahospital.com', href: 'mailto:info@curanovahospital.com' },
  { Icon: MapPin, label: 'Address', value: 'Kitara, Wakiso District (Kampala-Entebbe Highway), Uganda', href: null },
  { Icon: Clock, label: 'Hours', value: '24/7 - Always Open', href: null },
]

export default function Contact() {
  return (
    <section id="contact" className="py-16 relative overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 opacity-15" style={{backgroundImage: 'radial-gradient(circle at 15% 50%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 85% 20%, #1d4ed8 0%, transparent 50%)'}} />

      {/* Glow orbs */}
      <div className="glow-orb w-80 h-80 bg-blue-500/15 top-1/4 right-1/4" />
      <div className="glow-orb w-60 h-60 bg-blue-700/20 bottom-1/4 left-1/4" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="section-tag-light">Reach Out</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Get In Touch</h2>
          <p className="text-blue-200 max-w-md mx-auto text-sm leading-relaxed">
            Book an appointment, ask a question, or find us - we are always here.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Contact info */}
          <div className="space-y-4">
            {contactInfo.map(({ Icon, label, value, href }) => (
              <div
                key={label + value}
                className="glass rounded-2xl p-5 flex items-center gap-5 hover:bg-white/14 transition-all group card-3d cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-600/80 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-600/30 group-hover:bg-blue-500 transition-colors icon-glow">
                  <Icon size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-blue-300 text-xs font-semibold uppercase tracking-wider mb-0.5">{label}</p>
                  {href ? (
                    <a href={href} className="text-white font-medium hover:text-blue-200 transition-colors underline-slide">
                      {value}
                    </a>
                  ) : (
                    <p className="text-white font-medium">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Direct email card */}
          <div className="glass rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="section-tag-light">Email Us</span>
              <h3 className="text-2xl font-bold text-white mt-4 mb-3">We are ready to help</h3>
              <p className="text-blue-200 text-sm leading-relaxed mb-6 max-w-md">
                For appointments, medical enquiries, visits or general questions, email our hospital team. We will respond as soon as possible.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href="mailto:info@curanovahospital.com"
                className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold py-4 rounded-xl transition-all shadow-xl shadow-blue-600/30 hover:-translate-y-0.5"
              >
                <Mail size={18} /> Email info@curanovahospital.com
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a href="tel:+256746431489" className="flex items-center justify-center gap-2 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-medium py-3 hover:bg-white/15 transition-colors">
                  <Phone size={15} /> 0746 431 489
                </a>
                <a href="tel:+256790466559" className="flex items-center justify-center gap-2 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-medium py-3 hover:bg-white/15 transition-colors">
                  <Phone size={15} /> 0790 466 559
                </a>
              </div>
              <p className="text-center text-blue-300 text-xs pt-2">
                For emergencies, please call us immediately or visit the hospital.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
