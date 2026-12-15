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
        subtitle="Email your preferred date and time and our team will confirm within 24 hours."
      />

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

      <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="bg-white rounded-3xl shadow-2xl shadow-blue-900/10 border border-blue-50 p-6 sm:p-10">
            <h2 className="text-2xl font-bold text-blue-900 mb-2">Book Your Appointment</h2>
            <p className="text-gray-500 text-sm mb-8">
              For fast confirmation, email us with your name, phone number, department, preferred date and time.
            </p>

            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="rounded-xl border border-gray-200 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Departments</p>
                  <p className="text-sm text-gray-600">{departments.join(' · ')}</p>
                </div>
                <div className="rounded-xl border border-gray-200 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Available slots</p>
                  <p className="text-sm text-gray-600">{timeSlots.join(' · ')}</p>
                </div>
              </div>

              <a
                href="mailto:info@curanovahospital.com?subject=Appointment%20Request"
                className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition-all shadow-xl shadow-blue-600/30 hover:-translate-y-0.5"
              >
                <Mail size={18} /> Email info@curanovahospital.com
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a href="tel:+256746431489" className="flex items-center justify-center gap-2 rounded-xl bg-blue-50 text-blue-700 text-sm font-semibold py-3 hover:bg-blue-100 transition-colors">
                  <Phone size={15} /> Call 0746 431 489
                </a>
                <a href="tel:+256790466559" className="flex items-center justify-center gap-2 rounded-xl bg-blue-50 text-blue-700 text-sm font-semibold py-3 hover:bg-blue-100 transition-colors">
                  <Phone size={15} /> Call 0790 466 559
                </a>
              </div>

              <p className="text-center text-xs text-gray-400">
                We will contact you within 24 hours to confirm your appointment.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
