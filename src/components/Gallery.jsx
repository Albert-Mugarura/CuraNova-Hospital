import { useState } from 'react'
import { X, ZoomIn } from 'lucide-react'

// Only images confirmed to exist in assets/
import p02 from '../assets/page_02.jpeg'
import p03 from '../assets/page_03.jpeg'
import p04 from '../assets/page_04.jpeg'
import p05 from '../assets/page_05.jpeg'
import p06 from '../assets/page_06.jpeg'
import p07 from '../assets/page_07.jpeg'
import p08 from '../assets/page_08.jpeg'
import p10 from '../assets/page_10.jpeg'
import p11 from '../assets/page_11.jpeg'
import p12 from '../assets/page_12.jpeg'
import p13 from '../assets/page_13.jpeg'
import p14 from '../assets/page_14.jpeg'

// Exterior — building shots, facades, signage
const exterior = [
  { src: p02, label: 'Building — Day View' },
  { src: p04, label: 'Main Entrance' },
  { src: p05, label: 'Front Facade' },
  { src: p03, label: 'Building — Dusk' },
  { src: p06, label: 'Night Illumination' },
  { src: p07, label: 'Signage — Night' },
  { src: p08, label: 'Full Building — Night' },
]

// Interior — reception, wards, corridors
const interior = [
  { src: p10, label: 'Waiting Area' },
  { src: p11, label: 'Reception Desk' },
  { src: p12, label: 'Reception Counter' },
  { src: p13, label: 'Patient Corridor' },
  { src: p14, label: 'Private Ward' },
]

const tabs = { All: [...exterior, ...interior], Exterior: exterior, Interior: interior }

export default function Gallery() {
  const [active, setActive] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const displayed = tabs[active]

  return (
    <section id="gallery" className="py-16 bg-white relative overflow-hidden">

      <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(circle at 80% 10%, rgba(59,130,246,0.08) 0%, transparent 50%)'}} />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="section-tag">Our Facility</span>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-3">Inside CuraNova</h2>
          <p className="text-gray-500 max-w-lg mx-auto text-sm leading-relaxed">
            A visual tour from the striking exterior to the carefully designed interior spaces.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex justify-center gap-2 mb-12">
          {Object.keys(tabs).map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                active === cat
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105'
                  : 'bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {displayed.map(({ src, label }) => (
            <div
              key={label}
              className="relative overflow-hidden rounded-2xl group break-inside-avoid cursor-pointer img-zoom shadow-md hover:shadow-xl hover:shadow-blue-900/15 transition-shadow duration-400"
              onClick={() => setLightbox({ src, label })}
            >
              <img src={src} alt={label} className="w-full object-cover" />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/75 via-blue-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-350 flex items-end justify-between">
                <div className="p-5">
                  <p className="text-white font-semibold text-sm">{label}</p>
                  <p className="text-blue-200 text-xs mt-0.5">Click to enlarge</p>
                </div>
                <div className="p-5">
                  <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <ZoomIn size={16} className="text-white" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-blue-950/97 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div className="max-w-5xl w-full" onClick={e => e.stopPropagation()}>
            <img
              src={lightbox.src}
              alt={lightbox.label}
              className="w-full rounded-2xl shadow-2xl"
            />
            <div className="flex items-center justify-between mt-5">
              <p className="text-white font-medium">{lightbox.label}</p>
              <button
                onClick={() => setLightbox(null)}
                className="flex items-center gap-2 px-5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-sm transition-colors"
              >
                <X size={14} /> Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
