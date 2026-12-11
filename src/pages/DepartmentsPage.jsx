import PageHero from '../components/PageHero'

const departments = [
  {
    name: 'General Medicine',
    desc: 'Outpatient consultations, diagnosis and management of common illnesses and chronic conditions for patients of all ages.',
    services: ['General consultations', 'Chronic disease management', 'Preventive care', 'Health screenings'],
    image: 'https://images.pexels.com/photos/6129154/pexels-photo-6129154.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Black medical team in a hospital corridor',
  },
  {
    name: 'Maternity & Gynaecology',
    desc: 'Comprehensive care for women throughout pregnancy, childbirth and beyond, in a safe and supportive environment.',
    services: ['Antenatal care', 'Safe delivery', 'Postnatal care', 'Family planning'],
    image: 'https://images.pexels.com/photos/34185205/pexels-photo-34185205.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Mother and newborn baby receiving care',
  },
  {
    name: 'Surgery',
    desc: 'General and specialised surgical procedures performed in a fully equipped, sterile operating theatre.',
    services: ['General surgery', 'Emergency surgery', 'Minor procedures', 'Post-operative care'],
    image: 'https://images.pexels.com/photos/16903231/pexels-photo-16903231.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Surgical team in an operating theatre',
  },
  {
    name: 'Laboratory',
    desc: 'Comprehensive diagnostic testing with fast, accurate results to support clinical decision-making.',
    services: ['Blood tests', 'Urinalysis', 'Microbiology', 'Pathology'],
    image: 'https://images.pexels.com/photos/3825541/pexels-photo-3825541.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Medical laboratory professional analyzing samples',
  },
  {
    name: 'Radiology & Imaging',
    desc: 'Digital X-ray and imaging services for accurate diagnosis of a wide range of conditions.',
    services: ['Digital X-ray', 'Chest imaging', 'Bone fracture diagnosis', 'Imaging reports'],
    image: 'https://images.pexels.com/photos/8770714/pexels-photo-8770714.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Radiology imaging scan on a medical monitor',
  },
  {
    name: 'Inpatient & Wards',
    desc: 'Private and semi-private wards designed for comfort and recovery, with round-the-clock nursing care.',
    services: ['Private rooms', 'Semi-private rooms', '24/7 nursing', 'Patient monitoring'],
    image: 'https://images.pexels.com/photos/6129236/pexels-photo-6129236.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Black healthcare worker attending to a patient in a hospital ward',
  },
  {
    name: 'Pharmacy',
    desc: 'On-site pharmacy stocked with a full range of prescription and over-the-counter medications.',
    services: ['Prescription dispensing', 'OTC medications', 'Medication counselling', 'Drug availability'],
    image: 'https://images.pexels.com/photos/30678215/pexels-photo-30678215.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'African pharmacist assisting customers in a pharmacy',
  },
  {
    name: 'Emergency & Casualty',
    desc: '24/7 emergency care with rapid response, triage and stabilisation for all critical and urgent cases.',
    services: ['24/7 emergency', 'Triage', 'Trauma care', 'Critical stabilisation'],
    image: 'https://images.pexels.com/photos/6129192/pexels-photo-6129192.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Black medical team providing urgent care in a hospital',
  },
  {
    name: 'Paediatrics',
    desc: 'Dedicated healthcare for infants, children and adolescents, delivered with expertise and compassion.',
    services: ['Child consultations', 'Immunisation', 'Growth monitoring', 'Paediatric emergencies'],
    image: 'https://images.pexels.com/photos/34185202/pexels-photo-34185202.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Healthcare worker caring for a child patient',
  },
  {
    name: 'Orthopaedics',
    desc: 'Diagnosis and treatment of bone, joint and musculoskeletal conditions and injuries.',
    services: ['Fracture management', 'Joint conditions', 'Physiotherapy referral', 'Orthopaedic surgery'],
    image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Black doctor consulting with a patient',
  },
]

export default function DepartmentsPage() {
  return (
    <>
      <PageHero
        tag="Medical Departments"
        title="Our Departments"
        subtitle="Specialised care delivered by dedicated teams — every department focused on your health."
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {departments.map(({ name, desc, services, image, alt }) => (
              <div key={name} className="card-3d bg-white rounded-2xl border border-gray-100 overflow-hidden group cursor-default relative">
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={image}
                    alt={alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/50 via-blue-950/10 to-transparent" />
                  <h3 className="absolute bottom-4 left-5 right-5 font-bold text-white text-lg drop-shadow">{name}</h3>
                </div>
                <div className="p-6">
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {services.map((s) => (
                      <span key={s} className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full border border-blue-100">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
