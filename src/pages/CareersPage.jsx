import PageHero from '../components/PageHero'
import { Briefcase, Calendar, MapPin, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'

const jobs = [
  {
    title: 'Registered Nurse',
    dept: 'General Medicine & Wards',
    type: 'Full-time',
    deadline: '31 January 2025',
    description: 'We are looking for a qualified and compassionate Registered Nurse to join our inpatient ward team. The successful candidate will provide direct patient care, administer medications and collaborate with the medical team.',
    qualifications: [
      'Diploma or Degree in Nursing from a recognised institution',
      'Valid registration with the Uganda Nurses and Midwives Council',
      'Minimum 2 years clinical experience',
      'Strong communication and interpersonal skills',
      'Ability to work in a fast-paced environment',
    ],
    how: 'Send your CV, cover letter and copies of academic certificates to muhiirespencer@gmail.com with the subject line "Application – Registered Nurse".',
  },
  {
    title: 'Laboratory Technician',
    dept: 'Laboratory',
    type: 'Full-time',
    deadline: '28 February 2025',
    description: 'CuraNova Hospital is seeking a skilled Laboratory Technician to perform diagnostic tests, maintain laboratory equipment and ensure accurate, timely reporting of results.',
    qualifications: [
      'Diploma or Degree in Medical Laboratory Technology',
      'Registration with the Allied Health Professionals Council of Uganda',
      'Minimum 1 year laboratory experience',
      'Attention to detail and accuracy',
      'Knowledge of laboratory safety protocols',
    ],
    how: 'Send your CV, cover letter and copies of academic certificates to muhiirespencer@gmail.com with the subject line "Application – Laboratory Technician".',
  },
  {
    title: 'Receptionist / Front Desk Officer',
    dept: 'Administration',
    type: 'Full-time',
    deadline: '15 January 2025',
    description: 'We are looking for a professional and friendly Receptionist to be the first point of contact for patients and visitors at CuraNova Hospital.',
    qualifications: [
      'Diploma in Business Administration, Office Management or related field',
      'Excellent communication and customer service skills',
      'Proficiency in Microsoft Office (Word, Excel)',
      'Ability to handle a busy front desk environment',
      'Previous experience in a healthcare setting is an advantage',
    ],
    how: 'Send your CV and cover letter to muhiirespencer@gmail.com with the subject line "Application – Receptionist".',
  },
]

function JobCard({ job }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all">
      <button
        className="w-full text-left p-5 sm:p-7 flex items-start justify-between gap-4 hover:bg-blue-50/50 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <div className="flex gap-4 items-start">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-600/25">
            <Briefcase size={20} className="text-white" />
          </div>
          <div>
            <h3 className="font-bold text-blue-900 text-base mb-1">{job.title}</h3>
            <div className="flex flex-wrap gap-3 text-xs text-gray-500">
              <span className="flex items-center gap-1"><MapPin size={12} /> {job.dept}</span>
              <span className="flex items-center gap-1"><Briefcase size={12} /> {job.type}</span>
              <span className="flex items-center gap-1"><Calendar size={12} /> Deadline: {job.deadline}</span>
            </div>
          </div>
        </div>
        {open ? <ChevronUp size={20} className="text-blue-600 flex-shrink-0 mt-1" /> : <ChevronDown size={20} className="text-gray-400 flex-shrink-0 mt-1" />}
      </button>

      {open && (
        <div className="px-5 sm:px-7 pb-5 sm:pb-7 border-t border-gray-50">
          <div className="pt-5 space-y-5">
            <div>
              <h4 className="font-semibold text-blue-900 text-sm mb-2">Job Description</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{job.description}</p>
            </div>
            <div>
              <h4 className="font-semibold text-blue-900 text-sm mb-2">Qualifications & Requirements</h4>
              <ul className="space-y-1.5">
                {job.qualifications.map(q => (
                  <li key={q} className="flex gap-2 text-sm text-gray-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-2" />
                    {q}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-blue-900 text-sm mb-2">How to Apply</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{job.how}</p>
            </div>
            <a
              href="mailto:muhiirespencer@gmail.com"
              className="inline-block px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-blue-600/25 hover:-translate-y-0.5"
            >
              Apply Now
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

export default function CareersPage() {
  return (
    <>
      <PageHero
        tag="Careers"
        title="Join Our Team"
        subtitle="Be part of a team committed to delivering quality healthcare to the people of Uganda."
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-8">
            <span className="section-tag">Open Positions</span>
            <h2 className="text-3xl font-bold text-blue-900 mb-3">Current Vacancies</h2>
            <p className="text-gray-500 max-w-lg mx-auto text-sm leading-relaxed">
              Click on any position to view the full job description, qualifications and how to apply.
            </p>
          </div>

          <div className="space-y-4">
            {jobs.map(job => <JobCard key={job.title} job={job} />)}
          </div>

          {/* General application */}
          <div className="mt-10 bg-gradient-to-br from-blue-900 to-blue-700 rounded-3xl p-6 sm:p-8 text-center shadow-2xl shadow-blue-900/30">
            <h3 className="text-xl font-bold text-white mb-3">Don't see a suitable position?</h3>
            <p className="text-blue-200 text-sm mb-6 max-w-md mx-auto">
              We welcome general applications from qualified healthcare professionals.
              Send us your CV and we will keep it on file for future opportunities.
            </p>
            <a
              href="mailto:muhiirespencer@gmail.com"
              className="inline-block px-7 py-3 bg-white text-blue-700 font-semibold rounded-xl hover:bg-blue-50 transition-colors shadow-lg"
            >
              Send General Application
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
