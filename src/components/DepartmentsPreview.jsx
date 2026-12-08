import { Link } from 'react-router-dom'
import { Baby, Scissors, FlaskConical, Stethoscope, ArrowRight } from 'lucide-react'

const preview = [
  { Icon: Stethoscope, name: 'General Medicine', desc: 'Outpatient consultations and general health management for all ages.' },
  { Icon: Baby, name: 'Maternity', desc: 'Antenatal care, safe delivery and postnatal support in a caring environment.' },
  { Icon: Scissors, name: 'Surgery', desc: 'General and specialised surgical procedures in a fully equipped theatre.' },
  { Icon: FlaskConical, name: 'Laboratory', desc: 'Comprehensive diagnostic testing with fast, accurate results.' },
]

export default function DepartmentsPreview() {
  return (
    <section className="py-16 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="section-tag">Medical Departments</span>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-3">Our Departments</h2>
          <p className="text-gray-500 max-w-lg mx-auto text-sm leading-relaxed">
            Specialised departments staffed by dedicated professionals focused on delivering the best outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {preview.map(({ Icon, name, desc }) => (
            <div key={name} className="card-3d bg-white rounded-2xl p-7 border border-gray-100 group cursor-default relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-blue-400/0 group-hover:from-blue-600/4 group-hover:to-blue-400/4 transition-all duration-500 rounded-2xl" />
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center mb-5 shadow-lg shadow-blue-600/25 icon-glow">
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="font-semibold text-blue-900 mb-2">{name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                <div className="mt-5 h-0.5 w-0 bg-gradient-to-r from-blue-600 to-blue-400 group-hover:w-full transition-all duration-500 rounded-full" />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/departments"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-600/30 hover:-translate-y-0.5"
          >
            View All Departments <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}
