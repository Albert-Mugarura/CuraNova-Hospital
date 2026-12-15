import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, CheckCircle, AlertCircle } from 'lucide-react'
import { supabase } from '../lib/supabase'

const contactInfo = [
  { Icon: Phone, label: 'Phone', value: '0746 431 489', href: 'tel:+256746431489' },
  { Icon: Phone, label: 'Phone', value: '0790 466 559', href: 'tel:+256790466559' },
  { Icon: Mail, label: 'Email', value: 'info@curanovahospital.com', href: 'mailto:info@curanovahospital.com' },
  { Icon: MapPin, label: 'Address', value: 'Kitara, Wakiso District (Kampala-Entebbe Highway), Uganda', href: null },
  { Icon: Clock, label: 'Hours', value: '24/7 - Always Open', href: null },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState({ type: '', message: '' })

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus({ type: '', message: '' })

    if (!supabase) {
      setStatus({ type: 'error', message: 'Message service is not connected yet. Please call or email us directly.' })
      return
    }

    setSubmitting(true)
    try {
      const { error } = await supabase.from('enquiries').insert({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        subject: form.subject.trim() || 'Website enquiry',
        message: form.message.trim(),
        status: 'new',
      })
      if (error) throw error
      setStatus({ type: 'success', message: 'Your message has been sent. We will get back to you soon.' })
      setForm({ name: '', phone: '', email: '', subject: '', message: '' })
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Failed to send message. Please try again.' })
    } finally {
      setSubmitting(false)
    }
  }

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

          {/* Form */}
          <form className="glass rounded-3xl p-6 sm:p-8 space-y-5" onSubmit={handleSubmit}>
            {status.message && (
              <div className={`flex items-start gap-2 rounded-xl px-4 py-3 text-sm ${status.type === 'success' ? 'bg-green-500/15 border border-green-300/30 text-green-100' : 'bg-red-500/15 border border-red-300/30 text-red-100'}`}>
                {status.type === 'success' ? <CheckCircle size={16} className="mt-0.5 flex-shrink-0" /> : <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />}
                <span>{status.message}</span>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-blue-200 text-xs font-semibold uppercase tracking-wider block mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-blue-300/50 focus:outline-none focus:border-blue-400 focus:bg-white/15 transition-all text-sm"
                />
              </div>
              <div>
                <label className="text-blue-200 text-xs font-semibold uppercase tracking-wider block mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                  placeholder="07XX XXX XXX"
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-blue-300/50 focus:outline-none focus:border-blue-400 focus:bg-white/15 transition-all text-sm"
                />
              </div>
            </div>
            <div>
              <label className="text-blue-200 text-xs font-semibold uppercase tracking-wider block mb-2">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-blue-300/50 focus:outline-none focus:border-blue-400 focus:bg-white/15 transition-all text-sm"
              />
            </div>
            <div>
              <label className="text-blue-200 text-xs font-semibold uppercase tracking-wider block mb-2">
                Subject
              </label>
              <input
                type="text"
                value={form.subject}
                onChange={e => setForm({ ...form, subject: e.target.value })}
                placeholder="How can we help?"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-blue-300/50 focus:outline-none focus:border-blue-400 focus:bg-white/15 transition-all text-sm"
              />
            </div>
            <div>
              <label className="text-blue-200 text-xs font-semibold uppercase tracking-wider block mb-2">
                Message
              </label>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                placeholder="How can we help you?"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-blue-300/50 focus:outline-none focus:border-blue-400 focus:bg-white/15 transition-all resize-none text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition-all shadow-xl shadow-blue-600/30 hover:shadow-blue-500/50 hover:-translate-y-0.5"
            >
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
