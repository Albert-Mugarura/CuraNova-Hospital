import {
  FlaskConical, Scan, BedDouble, Scissors,
  Baby, Pill, Stethoscope, Siren
} from 'lucide-react'

const services = [
  {
    Icon: FlaskConical,
    title: 'Laboratory Services',
    desc: 'Full diagnostic lab for blood tests, urinalysis, microbiology, and pathology with rapid turnaround.',
  },
  {
    Icon: Scan,
    title: 'X-Ray & Imaging',
    desc: 'Digital X-ray and imaging for accurate diagnosis of bone fractures, chest conditions, and more.',
  },
  {
    Icon: BedDouble,
    title: 'Private Wards',
    desc: 'Comfortable private and semi-private rooms with CuraNova branded bedding for a restful recovery.',
  },
  {
    Icon: Scissors,
    title: 'Surgical Theatre',
    desc: 'Fully equipped operating theatre for general and specialized surgical procedures.',
  },
  {
    Icon: Baby,
    title: 'Maternity Care',
    desc: 'Antenatal, safe delivery, and postnatal care in a warm, supportive environment.',
  },
  {
    Icon: Pill,
    title: 'Pharmacy',
    desc: 'On-site pharmacy stocked with prescription and over-the-counter medications.',
  },
  {
    Icon: Stethoscope,
    title: 'Outpatient Clinic',
    desc: 'General consultations, specialist clinics, and follow-up care for patients of all ages.',
  },
  {
    Icon: Siren,
    title: 'Emergency Services',
    desc: '24/7 emergency care with rapid response and stabilization for all critical cases.',
  },
]

export default function Services() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="section-tag">What We Offer</span>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Comprehensive Medical Services</h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
            From routine check-ups to complex surgical procedures — all under one roof.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map(({ Icon, title, desc }) => (
            <div
              key={title}
              className="card-3d bg-white rounded-2xl p-6 border border-gray-100 group cursor-default relative overflow-hidden"
            >
              {/* Hover background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-blue-600/0 group-hover:from-blue-600/5 group-hover:to-blue-400/5 transition-all duration-500 rounded-2xl" />

              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center mb-5 shadow-lg shadow-blue-600/25 icon-glow">
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="font-semibold text-blue-900 mb-2 text-base">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                <div className="mt-5 h-0.5 w-0 bg-gradient-to-r from-blue-600 to-blue-400 group-hover:w-full transition-all duration-500 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
