import { Link } from 'react-router-dom'
import { ArrowRight, Stethoscope } from 'lucide-react'

const doctors = [
  { name: 'Dr. Sarah Nakato', specialty: 'General Physician', exp: '10+ years experience' },
  { name: 'Dr. James Okello', specialty: 'Surgeon', exp: '12+ years experience' },
  { name: 'Dr. Grace Apio', specialty: 'Obstetrician & Gynaecologist', exp: '8+ years experience' },
]

export default function DoctorsPreview() {
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-20" style={{backgroundImage:'radial-gradient(circle at 10% 50%, rgba(29,78,216,0.06) 0%, transparent 50%)'}} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="section-tag">Medical Team</span>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-3">Meet Our Doctors</h2>
          <p className="text-gray-500 max-w-lg mx-auto text-sm leading-relaxed">
            Qualified and compassionate professionals here to provide the best possible care.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          {doctors.map(({ name, specialty, exp }) => (
            <div key={name} className="card-3d bg-white rounded-2xl border border-gray-100 overflow-hidden group cursor-default">
              <div className="h-44 bg-gradient-to-br from-blue-900 to-blue-700 flex items-center justify-center relative overflow-hidden">
                <div className="w-20 h-20 rounded-full bg-white/15 flex items-center justify-center">
                  <Stethoscope size={36} className="text-white/70" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/40 to-transparent" />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-blue-900 text-sm mb-0.5">{name}</h3>
                <p className="text-blue-600 text-xs font-semibold mb-2">{specialty}</p>
                <p className="text-gray-400 text-xs">{exp}</p>
                <div className="mt-3 h-0.5 w-0 bg-gradient-to-r from-blue-600 to-blue-400 group-hover:w-full transition-all duration-500 rounded-full" />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link to="/doctors" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-600/30 hover:-translate-y-0.5 text-sm">
            Meet All Doctors <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
