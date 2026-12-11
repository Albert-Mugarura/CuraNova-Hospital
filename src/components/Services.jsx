const services = [
  {
    title: 'Laboratory Services',
    desc: 'Full diagnostic lab for blood tests, urinalysis, microbiology, and pathology with rapid turnaround.',
    image: 'https://images.pexels.com/photos/3825541/pexels-photo-3825541.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Medical laboratory professional analyzing samples',
  },
  {
    title: 'X-Ray & Imaging',
    desc: 'Digital X-ray and imaging for accurate diagnosis of bone fractures, chest conditions, and more.',
    image: 'https://images.pexels.com/photos/8770714/pexels-photo-8770714.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Radiology imaging scan on a medical monitor',
  },
  {
    title: 'Private Wards',
    desc: 'Comfortable private and semi-private rooms with CuraNova branded bedding for a restful recovery.',
    image: 'https://images.pexels.com/photos/6129236/pexels-photo-6129236.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Black healthcare worker attending to a patient in a hospital ward',
  },
  {
    title: 'Surgical Theatre',
    desc: 'Fully equipped operating theatre for general and specialized surgical procedures.',
    image: 'https://images.pexels.com/photos/16903231/pexels-photo-16903231.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Surgical team in an operating theatre',
  },
  {
    title: 'Maternity Care',
    desc: 'Antenatal, safe delivery, and postnatal care in a warm, supportive environment.',
    image: 'https://images.pexels.com/photos/34185205/pexels-photo-34185205.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Mother and newborn baby receiving care',
  },
  {
    title: 'Pharmacy',
    desc: 'On-site pharmacy stocked with prescription and over-the-counter medications.',
    image: 'https://images.pexels.com/photos/30678215/pexels-photo-30678215.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'African pharmacist assisting customers in a pharmacy',
  },
  {
    title: 'Outpatient Clinic',
    desc: 'General consultations, specialist clinics, and follow-up care for patients of all ages.',
    image: 'https://images.pexels.com/photos/6129154/pexels-photo-6129154.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Black medical team in a hospital corridor',
  },
  {
    title: 'Emergency Services',
    desc: '24/7 emergency care with rapid response and stabilization for all critical cases.',
    image: 'https://images.pexels.com/photos/6129192/pexels-photo-6129192.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Black medical team providing urgent care in a hospital',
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
          {services.map(({ title, desc, image, alt }) => (
            <div
              key={title}
              className="card-3d bg-white rounded-2xl border border-gray-100 group cursor-default relative overflow-hidden"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={image}
                  alt={alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/30 to-transparent" />
              </div>
              <div className="relative p-6">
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
