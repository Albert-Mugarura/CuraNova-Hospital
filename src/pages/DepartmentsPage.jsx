import PageHero from '../components/PageHero'
import { Baby, Scissors, FlaskConical, Stethoscope, Scan, Pill, BedDouble, Siren, Brain, Bone } from 'lucide-react'

const departments = [
  {
    Icon: Stethoscope,
    name: 'General Medicine',
    desc: 'Outpatient consultations, diagnosis and management of common illnesses and chronic conditions for patients of all ages.',
    services: ['General consultations', 'Chronic disease management', 'Preventive care', 'Health screenings'],
  },
  {
    Icon: Baby,
    name: 'Maternity & Gynaecology',
    desc: 'Comprehensive care for women throughout pregnancy, childbirth and beyond, in a safe and supportive environment.',
    services: ['Antenatal care', 'Safe delivery', 'Postnatal care', 'Family planning'],
  },
  {
    Icon: Scissors,
    name: 'Surgery',
    desc: 'General and specialised surgical procedures performed in a fully equipped, sterile operating theatre.',
    services: ['General surgery', 'Emergency surgery', 'Minor procedures', 'Post-operative care'],
  },
  {
    Icon: FlaskConical,
    name: 'Laboratory',
    desc: 'Comprehensive diagnostic testing with fast, accurate results to support clinical decision-making.',
    services: ['Blood tests', 'Urinalysis', 'Microbiology', 'Pathology'],
  },
  {
    Icon: Scan,
    name: 'Radiology & Imaging',
    desc: 'Digital X-ray and imaging services for accurate diagnosis of a wide range of conditions.',
    services: ['Digital X-ray', 'Chest imaging', 'Bone fracture diagnosis', 'Imaging reports'],
  },
  {
    Icon: BedDouble,
    name: 'Inpatient & Wards',
    desc: 'Private and semi-private wards designed for comfort and recovery, with round-the-clock nursing care.',
    services: ['Private rooms', 'Semi-private rooms', '24/7 nursing', 'Patient monitoring'],
  },
  {
    Icon: Pill,
    name: 'Pharmacy',
    desc: 'On-site pharmacy stocked with a full range of prescription and over-the-counter medications.',
    services: ['Prescription dispensing', 'OTC medications', 'Medication counselling', 'Drug availability'],
  },
  {
    Icon: Siren,
    name: 'Emergency & Casualty',
    desc: '24/7 emergency care with rapid response, triage and stabilisation for all critical and urgent cases.',
    services: ['24/7 emergency', 'Triage', 'Trauma care', 'Critical stabilisation'],
  },
  {
    Icon: Brain,
    name: 'Paediatrics',
    desc: 'Dedicated healthcare for infants, children and adolescents, delivered with expertise and compassion.',
    services: ['Child consultations', 'Immunisation', 'Growth monitoring', 'Paediatric emergencies'],
  },
  {
    Icon: Bone,
    name: 'Orthopaedics',
    desc: 'Diagnosis and treatment of bone, joint and musculoskeletal conditions and injuries.',
    services: ['Fracture management', 'Joint conditions', 'Physiotherapy referral', 'Orthopaedic surgery'],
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
            {departments.map(({ Icon, name, desc, services }) => (
              <div key={name} className="card-3d bg-white rounded-2xl border border-gray-100 p-8 group cursor-default relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-blue-400/0 group-hover:from-blue-600/4 group-hover:to-blue-400/4 transition-all duration-500 rounded-2xl" />
                <div className="relative flex flex-col sm:flex-row gap-4 sm:gap-5">
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-600/25 icon-glow">
                    <Icon size={24} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-blue-900 text-lg mb-2">{name}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4">{desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {services.map(s => (
                        <span key={s} className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full border border-blue-100">
                          {s}
                        </span>
                      ))}
                    </div>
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
