import { MapPin, Clock, Navigation } from 'lucide-react'

export default function Location() {
  return (
    <section id="location" className="py-16 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">

      <div className="absolute inset-0 opacity-25" style={{backgroundImage: 'radial-gradient(circle at 20% 80%, rgba(29,78,216,0.07) 0%, transparent 50%)'}} />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="section-tag">Where To Find Us</span>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-3">Our Location</h2>
          <p className="text-gray-500 max-w-md mx-auto text-sm leading-relaxed">
            Kitara, Wakiso District (along the Kampala–Entebbe Highway) — easy to reach at any time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* Info cards */}
          <div className="space-y-4">
            <div className="card-3d bg-white rounded-2xl p-6 border border-blue-50 shadow-sm cursor-default">
              <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center mb-4 shadow-lg shadow-blue-600/30 icon-glow">
                <MapPin size={20} className="text-white" />
              </div>
              <h3 className="font-semibold text-blue-900 mb-1">Address</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Kitara, Wakiso District (Kampala–Entebbe Highway), Uganda</p>
            </div>

            <div className="card-3d bg-white rounded-2xl p-6 border border-blue-50 shadow-sm cursor-default">
              <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center mb-4 shadow-lg shadow-blue-600/30 icon-glow">
                <Clock size={20} className="text-white" />
              </div>
              <h3 className="font-semibold text-blue-900 mb-1">Working Hours</h3>
              <p className="text-gray-500 text-sm">Open 24 hours, 7 days a week</p>
              <p className="text-blue-600 text-xs font-semibold mt-1">Emergency services always available</p>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 text-white shadow-xl shadow-blue-600/30 card-3d cursor-default">
              <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center mb-4">
                <Navigation size={20} className="text-white" />
              </div>
              <p className="font-semibold mb-1">Need directions?</p>
              <p className="text-blue-200 text-sm mb-5 leading-relaxed">
                We are located in Kitara, Wakiso District, along the Kampala–Entebbe Highway — easily accessible from Kampala and Entebbe.
              </p>
              <a
                href="https://maps.google.com/?q=Kitara+Wakiso+District+Kampala+Entebbe+Highway+Uganda"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-5 py-2.5 bg-white text-blue-700 font-semibold text-sm rounded-xl hover:bg-blue-50 transition-colors shadow-lg"
              >
                Open in Google Maps
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-2 rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/15 border border-blue-100">
            <iframe
              title="CuraNova Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127672.47098788!2d32.5!3d0.31!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177d86c0a0f8c1b1%3A0x0!2sKampala%E2%80%93Entebbe%20Rd%2C%20Uganda!5e0!3m2!1sen!2sug!4v1700000000000"
              width="100%"
              height="360"
              className="block sm:h-[480px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
