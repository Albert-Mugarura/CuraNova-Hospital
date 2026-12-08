export default function PageHero({ tag, title, subtitle, bg }) {
  return (
    <section
      className="relative pt-28 pb-14 overflow-hidden"
      style={{ background: bg || 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #1d4ed8 100%)' }}
    >
      <div className="absolute inset-0 opacity-15" style={{backgroundImage:'radial-gradient(circle at 20% 60%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 80% 20%, #1d4ed8 0%, transparent 50%)'}} />
      <div className="glow-orb w-80 h-80 bg-blue-500/15 top-0 right-1/4" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <span className="section-tag-light">{tag}</span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2 mb-4">{title}</h1>
        {subtitle && <p className="text-blue-200 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">{subtitle}</p>}
      </div>
    </section>
  )
}
