import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const preview = [
  {
    name: 'General Medicine',
    desc: 'Outpatient consultations and general health management for all ages.',
    image: 'https://images.pexels.com/photos/6129154/pexels-photo-6129154.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Black medical team in a hospital corridor',
  },
  {
    name: 'Maternity & Gynaecology',
    desc: 'Antenatal care, safe delivery and postnatal support in a caring environment.',
    image: 'https://images.pexels.com/photos/34185205/pexels-photo-34185205.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Mother and newborn baby receiving care',
  },
  {
    name: 'Surgery',
    desc: 'General and specialised surgical procedures in a fully equipped theatre.',
    image: 'https://images.pexels.com/photos/16903231/pexels-photo-16903231.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Surgical team in an operating theatre',
  },
  {
    name: 'Laboratory',
    desc: 'Comprehensive diagnostic testing with fast, accurate results.',
    image: 'https://images.pexels.com/photos/3825541/pexels-photo-3825541.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Medical laboratory professional analyzing samples',
  },
  {
    name: 'Radiology & Imaging',
    desc: 'Digital X-ray and imaging for accurate diagnosis of conditions.',
    image: 'https://images.pexels.com/photos/8770714/pexels-photo-8770714.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Radiology imaging scan on a medical monitor',
  },
  {
    name: 'Inpatient & Wards',
    desc: 'Comfortable wards with round-the-clock nursing care and monitoring.',
    image: 'https://images.pexels.com/photos/6129236/pexels-photo-6129236.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Black healthcare worker attending to a patient in a hospital ward',
  },
  {
    name: 'Pharmacy',
    desc: 'On-site pharmacy stocked with prescription and OTC medications.',
    image: 'https://images.pexels.com/photos/30678215/pexels-photo-30678215.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'African pharmacist assisting customers in a pharmacy',
  },
  {
    name: 'Emergency & Casualty',
    desc: '24/7 emergency care with rapid response for all critical cases.',
    image: 'https://images.pexels.com/photos/6129192/pexels-photo-6129192.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Black medical team providing urgent care in a hospital',
  },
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
          {preview.map(({ name, desc, image, alt }) => (
            <div key={name} className="card-3d bg-white rounded-2xl border border-gray-100 group cursor-default relative overflow-hidden">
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
