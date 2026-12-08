import PageHero from '../components/PageHero'
import { Calendar, Clock, User, Phone, Mail, Stethoscope } from 'lucide-react'

const departments = [
  'General Medicine', 'Maternity & Gynaecology', 'Surgery', 'Laboratory',
  'Radiology & Imaging', 'Paediatrics', 'Orthopaedics', 'Emergency & Casualty', 'Pharmacy',
]

const timeSlots = [
  '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM',
]

const steps = [
  { Icon: User, label: 'Fill your details', desc: 'Provide your name and contact information.' },
  { Icon: Stethoscope, label: 'Choose department', desc: 'Select the department or service you need.' },
  { Icon: Calendar, label: 'Pick a date & time', desc: 'Choose a convenient appointment slot.' },
  { Icon: Clock, label: 'Confirmation', desc: 'We will confirm your appointment by phone or email.' },
]

export default function AppointmentPage() {
  return (
    <>
      <PageHero
        tag="Book Appointment"
        title="Schedule a Visit"
        subtitle="Book your appointment online and we will confirm within 24 hours."
      />

      {/* How it works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="section-tag">Process</span>
            <h2 className="text-3xl font-bold text-blue-900">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map(({ Icon, label, desc }, i) => (
              <div key={label} className="card-3d bg-white rounded-2xl p-7 border border-gray-100 text-center group cursor-default">
                <div className="relative mx-auto w-14 h-14 mb-5">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-600/25 icon-glow">
                    <Icon size={24} className="text-white" />
                  </div>
                  <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-semibold text-blue-900 mb-2 text-sm">{label}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking form */}
      <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="bg-white rounded-3xl shadow-2xl shadow-blue-900/10 border border-blue-50 p-6 sm:p-10">
            <h2 className="text-2xl font-bold text-blue-900 mb-2">Book Your Appointment</h2>
            <p className="text-gray-500 text-sm mb-8">Fill in the form below and we will get back to you to confirm.</p>

            <form className="space-y-5" onSubmit={e => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-blue-900 text-xs font-semibold uppercase tracking-wider block mb-2">Full Name</label>
                  <input type="text" placeholder="Your full name" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all" />
                </div>
                <div>
                  <label className="text-blue-900 text-xs font-semibold uppercase tracking-wider block mb-2">Phone Number</label>
                  <input type="tel" placeholder="07XX XXX XXX" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all" />
                </div>
              </div>

              <div>
                <label className="text-blue-900 text-xs font-semibold uppercase tracking-wider block mb-2">Email Address</label>
                <input type="email" placeholder="you@example.com" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all" />
              </div>

              <div>
                <label className="text-blue-900 text-xs font-semibold uppercase tracking-wider block mb-2">Department / Service</label>
                <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all bg-white">
                  <option value="">Select a department</option>
                  {departments.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-blue-900 text-xs font-semibold uppercase tracking-wider block mb-2">Preferred Date</label>
                  <input type="date" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all" />
                </div>
                <div>
                  <label className="text-blue-900 text-xs font-semibold uppercase tracking-wider block mb-2">Preferred Time</label>
                  <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all bg-white">
                    <option value="">Select a time</option>
                    {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-blue-900 text-xs font-semibold uppercase tracking-wider block mb-2">Additional Notes</label>
                <textarea rows={3} placeholder="Briefly describe your symptoms or reason for visit (optional)" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all resize-none" />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition-all shadow-xl shadow-blue-600/30 hover:shadow-blue-600/50 hover:-translate-y-0.5 text-sm"
              >
                Submit Appointment Request
              </button>
              <p className="text-center text-xs text-gray-400">
                We will contact you within 24 hours to confirm your appointment.
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
