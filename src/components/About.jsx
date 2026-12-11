import floorPlan from '../assets/page_09.jpeg'

const pillars = [
  {
    title: 'Modern Facility',
    desc: 'Fully equipped wards, surgical theatre, diagnostic lab, and X-ray rooms built to international standards.',
  },
  {
    title: 'Expert Medical Team',
    desc: 'Experienced doctors, nurses, and specialists dedicated to delivering precise, compassionate care.',
  },
  {
    title: 'Patient-Centred Care',
    desc: 'Every treatment plan is tailored to the individual — because no two patients are the same.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/20 img-zoom">
              <img src={floorPlan} alt="CuraNova — Ground Floor Layout" className="w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/55 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <div className="glass rounded-xl px-4 py-3">
                  <p className="text-white font-semibold text-sm">Reception & Ground Floor Layout</p>
                  <p className="text-blue-200 text-xs mt-0.5">Designed for seamless patient flow</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 glass-dark rounded-2xl px-4 py-3 shadow-xl hidden lg:block">
              <p className="text-white font-bold text-xl">2024</p>
              <p className="text-blue-300 text-xs">Established</p>
            </div>
          </div>

          <div>
            <span className="section-tag">Who We Are</span>
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 leading-tight mb-4">
              Healthcare Built Around You
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-7">
              CuraNova Hospital is a modern, 100-bed healthcare facility in Kitara, Wakiso District, along the Kampala–Entebbe Highway.
              We combine advanced technology with genuine human care — from emergency response
              to specialist consultations, we are here every step of the way.
            </p>

            <div className="space-y-3">
              {pillars.map(({ title, desc }, i) => (
                <div key={title} className="flex gap-4 p-4 rounded-2xl stat-card group cursor-default">
                  <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-blue-600/30 icon-glow">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <h3 className="font-semibold text-blue-900 mb-0.5 text-sm">{title}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
