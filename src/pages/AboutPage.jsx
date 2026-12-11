import PageHero from '../components/PageHero'
import { Target, Eye, Heart, ShieldCheck, Microscope, Users } from 'lucide-react'
import floorPlan from '../assets/page_09.jpeg'
import building from '../assets/page_04.jpeg'
import corridor from '../assets/corridor.jpeg'
import sideview from '../assets/sideview.jpeg'

const values = [
  { Icon: Heart, label: 'Compassion', desc: 'Treating every patient with kindness and empathy.' },
  { Icon: ShieldCheck, label: 'Integrity', desc: 'Acting honestly and ethically in everything we do.' },
  { Icon: Microscope, label: 'Innovation', desc: 'Embracing modern healthcare technology and methods.' },
  { Icon: Users, label: 'Teamwork', desc: 'Working together to improve patient care and outcomes.' },
  { Icon: Target, label: 'Excellence', desc: 'Maintaining the highest standards of healthcare delivery.' },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        tag="About Us"
        title="Who We Are"
        subtitle="A modern hospital built on trust, technology and compassion — serving Kampala and beyond."
      />

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative img-zoom rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/20">
              <img src={building} alt="CuraNova Hospital Building" className="w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/50 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <div className="glass rounded-xl px-4 py-3">
                  <p className="text-white font-semibold text-sm">CuraNova Hospital</p>
                  <p className="text-blue-200 text-xs mt-0.5">Kitara, Wakiso District, Uganda</p>
                </div>
              </div>
            </div>
            <div>
              <span className="section-tag">Introduction</span>
              <h2 className="text-3xl font-bold text-blue-900 mb-4">About CuraNova Hospital</h2>
              <div className="space-y-3 text-gray-500 text-sm leading-relaxed">
                <p>
                  CuraNova Hospital is a modern, 100-bed healthcare facility in Kitara, Wakiso District,
                  along the Kampala–Entebbe Highway, Uganda. We were founded to make quality healthcare
                  accessible and affordable to every person in our community.
                </p>
                <p>
                  We provide a comprehensive range of services — from emergency and outpatient care to
                  surgery, maternity, laboratory diagnostics and specialist consultations — all under one roof.
                </p>
                <p>
                  We serve individuals and families across Kampala and the surrounding regions,
                  treating every patient with dignity, compassion and the highest standard of care.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="section-tag">Our History</span>
              <h2 className="text-3xl font-bold text-blue-900 mb-4">How We Started</h2>
              <div className="space-y-3 text-gray-500 text-sm leading-relaxed">
                <p>
                  CuraNova Hospital was established in response to a growing need for quality,
                  patient-centred healthcare in Kampala. The founders recognised that many residents
                  lacked access to modern facilities combining advanced technology with genuine human care.
                </p>
                <p>
                  Located in Kitara, Wakiso District, along the Kampala–Entebbe Highway — we ensure
                  patients from Kampala, Entebbe, and surrounding areas can reach us easily, at any time.
                </p>
                <p>
                  Since opening, CuraNova has grown steadily, expanding services and welcoming a team
                  of dedicated professionals committed to our founding vision.
                </p>
              </div>
            </div>
            <div className="relative img-zoom rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/20">
              <img src={floorPlan} alt="CuraNova Floor Plan" className="w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/40 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="section-tag">Direction</span>
            <h2 className="text-3xl font-bold text-blue-900">Mission & Vision</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card-3d bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 text-white shadow-2xl shadow-blue-600/30 cursor-default">
              <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center mb-5">
                <Target size={22} className="text-white" />
              </div>
              <h3 className="text-lg font-bold mb-3">Our Mission</h3>
              <p className="text-blue-100 leading-relaxed text-sm">
                "To provide accessible, affordable and quality healthcare services through professional
                medical care, innovation and dedication to patient wellbeing."
              </p>
            </div>
            <div className="card-3d bg-white rounded-3xl p-8 border border-blue-100 shadow-xl shadow-blue-900/10 cursor-default">
              <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center mb-5 shadow-lg shadow-blue-600/30">
                <Eye size={22} className="text-white" />
              </div>
              <h3 className="text-lg font-bold text-blue-900 mb-3">Our Vision</h3>
              <p className="text-gray-500 leading-relaxed text-sm">
                "To become a leading healthcare institution recognised for excellence, innovation
                and compassionate patient care."
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative">
        <img
          src={corridor}
          alt="CuraNova Hospital corridor"
          className="w-full h-[320px] sm:h-[420px] lg:h-[520px] object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
      </section>

      {/* Values */}
      <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="section-tag">What We Stand For</span>
            <h2 className="text-3xl font-bold text-blue-900">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {values.map(({ Icon, label, desc }) => (
              <div key={label} className="card-3d bg-white rounded-2xl p-6 border border-gray-100 text-center group cursor-default">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-blue-600/25 icon-glow">
                  <Icon size={20} className="text-white" />
                </div>
                <h3 className="font-bold text-blue-900 mb-1 text-sm">{label}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative">
        <img
          src={sideview}
          alt="CuraNova Hospital side view"
          className="w-full h-[320px] sm:h-[420px] lg:h-[520px] object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
      </section>
    </>
  )
}
