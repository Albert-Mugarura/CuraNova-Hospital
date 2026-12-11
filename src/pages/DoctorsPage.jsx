import PageHero from '../components/PageHero'
import { Stethoscope, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import sittingroom from '../assets/sittingroom.jpeg'

const doctors = [
  { name: 'Dr. Sarah Nakato', specialty: 'General Physician', dept: 'General Medicine', exp: '10+ years', days: 'Mon – Fri' },
  { name: 'Dr. James Okello', specialty: 'General Surgeon', dept: 'Surgery', exp: '12+ years', days: 'Mon – Sat' },
  { name: 'Dr. Grace Apio', specialty: 'Obstetrician & Gynaecologist', dept: 'Maternity', exp: '8+ years', days: 'Mon – Fri' },
  { name: 'Dr. Robert Ssemakula', specialty: 'Paediatrician', dept: 'Paediatrics', exp: '9+ years', days: 'Mon – Fri' },
  { name: 'Dr. Fatuma Namutebi', specialty: 'Emergency Physician', dept: 'Emergency & Casualty', exp: '7+ years', days: '24/7 Rotation' },
  { name: 'Dr. Peter Mugisha', specialty: 'Orthopaedic Surgeon', dept: 'Orthopaedics', exp: '11+ years', days: 'Tue – Sat' },
  { name: 'Dr. Agnes Kyomugisha', specialty: 'Radiologist', dept: 'Radiology & Imaging', exp: '6+ years', days: 'Mon – Fri' },
  { name: 'Dr. David Tumwine', specialty: 'Internal Medicine', dept: 'General Medicine', exp: '14+ years', days: 'Mon – Fri' },
]

export default function DoctorsPage() {
  return (
    <>
      <PageHero
        tag="Medical Team"
        title="Our Doctors"
        subtitle="Qualified, experienced and compassionate professionals dedicated to your health."
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {doctors.map(({ name, specialty, dept, exp, days }) => (
              <div key={name} className="card-3d bg-white rounded-2xl border border-gray-100 overflow-hidden group cursor-default">
                {/* Avatar */}
                <div className="h-48 bg-gradient-to-br from-blue-900 to-blue-700 flex items-center justify-center relative overflow-hidden">
                  <div className="w-20 h-20 rounded-full bg-white/15 flex items-center justify-center">
                    <Stethoscope size={36} className="text-white/70" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/40 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="px-2.5 py-1 bg-white/15 backdrop-blur-sm text-white text-xs font-medium rounded-full border border-white/20">
                      {dept}
                    </span>
                  </div>
                </div>
                {/* Info */}
                <div className="p-5">
                  <h3 className="font-bold text-blue-900 text-sm mb-0.5">{name}</h3>
                  <p className="text-blue-600 text-xs font-semibold mb-3">{specialty}</p>
                  <div className="space-y-1.5 text-xs text-gray-500">
                    <p>{exp}</p>
                    <p>Available: {days}</p>
                  </div>
                  <Link
                    to="/appointment"
                    className="mt-4 block text-center px-4 py-2 bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white text-xs font-semibold rounded-xl transition-all border border-blue-100 hover:border-blue-600"
                  >
                    Book Appointment
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 bg-gradient-to-r from-blue-900 to-blue-700 rounded-3xl p-7 sm:p-10 text-center shadow-2xl shadow-blue-900/30">
            <h3 className="text-2xl font-bold text-white mb-3">Need to speak with a doctor?</h3>
            <p className="text-blue-200 mb-6 max-w-md mx-auto">
              Call us now or book an appointment online. Our team is available 24/7 for emergencies.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+256746431489"
                className="flex items-center gap-2 px-6 py-3 bg-white text-blue-700 font-semibold rounded-xl hover:bg-blue-50 transition-colors shadow-lg"
              >
                <Phone size={18} /> 0746 431 489
              </a>
              <Link
                to="/appointment"
                className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-colors shadow-lg shadow-blue-600/30"
              >
                Book Online
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative">
        <img
          src={sittingroom}
          alt="CuraNova Hospital sitting room"
          className="w-full h-[320px] sm:h-[420px] lg:h-[520px] object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
      </section>
    </>
  )
}
