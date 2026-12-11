import { ArrowRight, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import buildingExterior from '../assets/page_04.jpeg'
import frontView from '../assets/frontview1.jpeg'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">

      {/* Background — exterior building photo */}
      <img
        src={buildingExterior}
        alt="CuraNova Hospital — Main Entrance"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Layered overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-950/96 via-blue-900/80 to-blue-800/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-blue-950/70 via-transparent to-transparent" />

      {/* Ambient glow orbs */}
      <div className="glow-orb w-96 h-96 bg-blue-600/20 top-1/4 left-1/4" />
      <div className="glow-orb w-64 h-64 bg-blue-400/10 bottom-1/4 right-1/3" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

        {/* Left — copy */}
        <div>
          <span className="section-tag-light fade-up">
            Kitara, Wakiso District
          </span>
          <p className="text-blue-300 text-sm font-medium tracking-wide mb-3 fade-up-delay-1">
            Modern Medicine. Compassionate Healing.
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-5 fade-up-delay-1">
            Your Health,<br />
            <span className="text-gradient">Our Mission</span>
          </h1>
          <p className="text-blue-100/85 text-base sm:text-lg leading-relaxed mb-8 max-w-lg fade-up-delay-2">
            CuraNova Hospital delivers world-class medical care with compassion and precision.
            State-of-the-art facilities, expert specialists, and patient-centred service — all under one roof.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 fade-up-delay-3">
            <Link
              to="/appointment"
              className="flex items-center gap-2 px-7 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all shadow-xl shadow-blue-600/40 hover:shadow-blue-500/60 hover:-translate-y-1"
            >
              Book Appointment <ArrowRight size={18} />
            </Link>
            <a
              href="tel:+256746431489"
              className="flex items-center gap-2 px-7 py-3.5 glass text-white font-semibold rounded-xl hover:bg-white/15 transition-all"
            >
              <Phone size={18} /> 0746 431 489
            </a>
          </div>
        </div>

        {/* Right — front view photo */}
        <div className="fade-up-delay-2">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-blue-950/50 border border-white/15 img-zoom">
            <img
              src={frontView}
              alt="CuraNova Hospital front view"
              className="w-full h-[320px] sm:h-[420px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/45 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <div className="glass rounded-xl px-4 py-3">
                <p className="text-white font-semibold text-sm">CuraNova Hospital</p>
                <p className="text-blue-200 text-xs mt-0.5">Kitara, Wakiso District (Kampala–Entebbe Highway)</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#about" className="absolute bottom-8 left-1/2 scroll-indicator flex flex-col items-center gap-2 text-blue-300">
        <span className="text-xs tracking-widest uppercase font-medium">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-blue-300 to-transparent" />
      </a>
    </section>
  )
}
