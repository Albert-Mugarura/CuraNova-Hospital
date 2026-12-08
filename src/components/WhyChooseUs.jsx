import { ShieldCheck, Users, Microscope, Heart, Star, Leaf } from 'lucide-react'

const reasons = [
  {
    Icon: ShieldCheck,
    title: 'Quality Healthcare',
    desc: 'We maintain the highest standards of medical care, following international protocols and best practices.',
  },
  {
    Icon: Users,
    title: 'Qualified Professionals',
    desc: 'Our team of experienced doctors, nurses and specialists are dedicated to your wellbeing.',
  },
  {
    Icon: Microscope,
    title: 'Modern Equipment',
    desc: 'State-of-the-art diagnostic and treatment technology for accurate results and better outcomes.',
  },
  {
    Icon: Heart,
    title: 'Compassionate Care',
    desc: 'Every patient is treated with kindness, dignity and respect — because you are more than a diagnosis.',
  },
  {
    Icon: Leaf,
    title: 'Clean & Safe Environment',
    desc: 'Our facility is maintained to the highest hygiene standards for your safety and comfort.',
  },
  {
    Icon: Star,
    title: 'Patient-First Approach',
    desc: 'Every decision we make is guided by what is best for the patient — always.',
  },
]

const values = [
  { label: 'Compassion', desc: 'Treating every patient with kindness' },
  { label: 'Integrity', desc: 'Acting honestly and ethically' },
  { label: 'Innovation', desc: 'Embracing modern healthcare technology' },
  { label: 'Teamwork', desc: 'Working together to improve patient care' },
  { label: 'Excellence', desc: 'Maintaining high standards of healthcare' },
]

export default function WhyChooseUs() {
  return (
    <section className="py-16 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20" style={{backgroundImage:'radial-gradient(circle at 90% 10%, rgba(59,130,246,0.08) 0%, transparent 50%)'}} />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="section-tag">Why CuraNova</span>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-3">Why Choose Us</h2>
          <p className="text-gray-500 max-w-lg mx-auto text-sm leading-relaxed">
            Committed to improving community health, patient safety and quality healthcare for everyone.
          </p>
        </div>

        {/* Reasons grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {reasons.map(({ Icon, title, desc }) => (
            <div key={title} className="card-3d bg-white rounded-2xl p-7 border border-gray-100 group cursor-default relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-blue-400/0 group-hover:from-blue-600/4 group-hover:to-blue-400/4 transition-all duration-500 rounded-2xl" />
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center mb-5 shadow-lg shadow-blue-600/25 icon-glow">
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="font-semibold text-blue-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Values strip */}
        <div className="bg-gradient-to-r from-blue-900 to-blue-700 rounded-3xl p-10 shadow-2xl shadow-blue-900/30">
          <p className="text-blue-200 text-sm font-semibold uppercase tracking-wider text-center mb-8">Our Core Values</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {values.map(({ label, desc }) => (
              <div key={label} className="text-center group cursor-default">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-white/20 transition-colors">
                  <span className="text-white font-bold text-lg">{label[0]}</span>
                </div>
                <p className="text-white font-semibold text-sm mb-1">{label}</p>
                <p className="text-blue-200 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
