import PageHero from '../components/PageHero'
import { Briefcase, Calendar, MapPin, ChevronDown, ChevronUp, Phone, Mail, X, Upload, CheckCircle, AlertCircle } from 'lucide-react'
import { useState } from 'react'
import { supabase } from '../lib/supabase'

const APPLY_EMAIL = 'info@curanovahospital.com'
const APPLY_DEADLINE = '14th December 2026'

const jobs = [
  {
    title: 'Medical Director',
    image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    imageAlt: 'Black doctor in a white coat',
    dept: 'Medical Services',
    type: 'Full-time',
    deadline: APPLY_DEADLINE,
    description: 'Lead all clinical services and establish CuraNova as a centre of medical excellence. You will build our clinical team from the ground up, set gold-standard clinical governance protocols, and champion a culture of patient safety and compassionate care. Reports to: Chief Executive Officer / Hospital Board.',
    responsibilities: [
      "Clinical Leadership & Strategy: Direct all clinical departments, spearhead service expansion, and align medical operations with the hospital's strategic goals.",
      'Governance & Compliance: Establish clinical SOPs, infection control protocols, and quality assurance frameworks in full compliance with Ugandan health regulations.',
      'Team Building: Partner with HR to recruit, onboard, mentor, and evaluate doctors, nurses, and allied health professionals.',
      'Quality & Patient Safety: Monitor clinical outcomes, manage medical risks, and drive continuous quality improvement across all wards and units.',
      'Resource & Referral Management: Ensure optimal use of medical equipment and pharmaceuticals while building strong referral networks with external specialists.',
    ],
    qualifications: [
      "Bachelor of Medicine and Bachelor of Surgery (MBChB) or equivalent (a Master's in a medical specialty, Healthcare Management, or MBA is an added advantage).",
      'Full registration and a valid annual practising licence from the Uganda Medical and Dental Practitioners Council (UMDPC).',
      'At least 5 years of post-internship clinical experience, including 2+ years in senior clinical leadership or hospital management.',
      'Proven track record in clinical governance, quality assurance, and leading multidisciplinary teams (experience commissioning a new hospital is a major plus).',
    ],
  },
  {
    title: 'Head of Operations',
    image: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    imageAlt: 'Black medical professionals in a hospital',
    dept: 'Hospital Administration & Operations',
    type: 'Full-time',
    deadline: APPLY_DEADLINE,
    description: 'Serve as the operational backbone of CuraNova Hospital. Turn our strategic vision into smooth day-to-day workflows, ensuring financial sustainability, efficient supply chains, and seamless support services. Reports to: Chief Executive Officer / General Manager.',
    responsibilities: [
      'Operational Setup & Execution: Design and enforce non-clinical SOPs, patient flow workflows (registration, billing, records), and administrative systems.',
      'Cross-Departmental Supervision: Lead and align HR, Procurement, Stores, Facilities Management, ICT, and general administration.',
      'Financial & Resource Stewardship: Develop operational budgets, control costs, oversee vendor contracts, and prevent stock-outs of critical hospital supplies.',
      'Infrastructure & Safety: Ensure all hospital facilities, non-medical equipment, and utilities are maintained to peak standards.',
      'Clinical-Admin Synergy: Partner closely with the Medical Director to ensure administrative functions actively support fast, uninterrupted patient care.',
    ],
    qualifications: [
      "Bachelor's degree in Business Administration, Hospital/Healthcare Management, Operations, or a related field (a Master's degree or MBA is an added advantage).",
      'At least 5 years of management experience in a hospital, healthcare network, or similarly complex, high-volume service environment.',
      'Demonstrated expertise in budgeting, supply chain/procurement, facilities management, and building operational systems from scratch.',
    ],
  },
  {
    title: 'Head of Client Experience and Customer Care',
    image: 'https://images.pexels.com/photos/6129491/pexels-photo-6129491.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    imageAlt: 'Black healthcare professional welcoming a patient',
    dept: 'Client Experience & Public Relations',
    type: 'Full-time',
    deadline: APPLY_DEADLINE,
    description: 'Shape our brand reputation and ensure every patient, visitor, and corporate partner experiences warmth, dignity, and responsiveness from arrival to discharge. Reports to: Chief Executive Officer / Head of Operations.',
    responsibilities: [
      "Service Culture & Training: Design CuraNova's service charter and train all clinical and non-clinical staff to deliver empathetic, patient-first care.",
      'Front-Office & Patient Flow: Supervise reception and customer care teams to minimize wait times and eliminate service bottlenecks.',
      'Feedback & Service Recovery: Build real-time patient feedback systems, resolve complaints swiftly, and turn insights into service improvements.',
      'Brand, PR & Outreach: Lead community health campaigns, corporate stakeholder engagement, and public relations to position CuraNova as a trusted healthcare leader.',
    ],
    qualifications: [
      "Bachelor's degree in Hospitality Management, Public Relations, Communications, Marketing, Business Administration, or a related field.",
      'At least 4-5 years of experience leading customer experience, hospitality operations, or client relations in healthcare, hospitality, aviation, or banking.',
      'Proven ability to design service standards, handle sensitive complaints with high emotional intelligence, and drive measurable satisfaction scores.',
    ],
  },
  {
    title: 'Head of Nursing',
    image: 'https://images.pexels.com/photos/6129685/pexels-photo-6129685.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    imageAlt: 'Black nurse caring for a patient',
    dept: 'Nursing Services',
    type: 'Full-time',
    deadline: APPLY_DEADLINE,
    description: 'Lead, supervise, and coordinate all nursing operations across the hospital. Acting as the vital link between executive management and the nursing team, you will set gold-standard clinical care protocols, mentor staff, and ensure every patient receives safe, dignified, and evidence-based care. Reports to: Chief Executive Officer / Hospital Board.',
    responsibilities: [
      'Clinical Leadership & Supervision: Oversee all Registered Nurses, Enrolled Nurses, and support staff to ensure nursing care meets the highest clinical and ethical standards.',
      'Workforce & Rota Management: Plan and manage duty rosters across all units to maintain safe nurse-to-patient ratios and balanced workloads.',
      'Patient Safety & Quality Improvement: Supervise the safe administration of medications and blood products, enforce infection control protocols, and lead continuous quality improvement initiatives.',
      'Multidisciplinary Collaboration: Partner closely with the Medical Director, doctors, pharmacists, and M&E teams to execute individualized care plans and track clinical KPIs.',
      'Emergency & Critical Care Readiness: Lead nursing responses during medical emergencies and ensure teams are trained to manage high-acuity patients.',
      'Staff Development & Appraisals: Conduct regular performance evaluations, identify training gaps, and organize continuous professional development (CPD) sessions.',
      'Resource & Budget Management: Monitor ward supplies, pharmaceuticals, and equipment usage while assisting in departmental budgeting to ensure cost-effective care.',
    ],
    qualifications: [
      "Bachelor of Science in Nursing (BSN) (a Master's in Nursing or Healthcare Administration is an added advantage).",
      'Full registration and a valid annual practising licence from the Uganda Nurses and Midwives Council (UNMC).',
      'Minimum of 4 years of clinical nursing experience, including at least 2 years in a leadership or supervisory role within a busy hospital.',
      'Hands-on experience in critical care (ICU, NICU, HDU) or Emergency Medicine.',
      'Strong leadership, mentorship, and conflict-resolution skills; high emotional intelligence and sound decision-making in high-acuity environments.',
    ],
  },
  {
    title: 'Medical Officer (General Practitioner)',
    image: 'https://images.pexels.com/photos/6129154/pexels-photo-6129154.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    imageAlt: 'Black medical team in a hospital corridor',
    dept: 'Medical Services',
    type: 'Full-time',
    deadline: APPLY_DEADLINE,
    description: 'Serve as the primary point of clinical care for outpatients and inpatients. You will diagnose and treat acute illnesses, manage chronic conditions, promote preventive health, and coordinate specialist referrals to deliver holistic, patient-centred care. Reports to: Medical Director.',
    responsibilities: [
      'Clinical Assessment & Diagnosis: Take comprehensive patient histories, perform physical examinations, and order/interpret diagnostic tests (lab work, imaging).',
      'Treatment & Inpatient Care: Prescribe evidence-based treatments, perform minor medical procedures, administer vaccinations, and monitor patient recovery.',
      'Chronic Disease Management: Develop and adjust long-term care plans for patients living with conditions such as hypertension, diabetes, and asthma.',
      'Preventive Health & Patient Education: Conduct routine health check-ups and screenings while advising patients on nutrition, lifestyle, and disease prevention.',
      'Care Coordination: Collaborate seamlessly with nurses, pharmacists, lab teams, and external specialists to ensure continuity of care.',
    ],
    qualifications: [
      'Bachelor of Medicine and Bachelor of Surgery (MBChB) from a recognized university.',
      'Full registration and a valid annual practising licence from the Uganda Medical and Dental Practitioners Council (UMDPC).',
      'At least 2 years of post-internship clinical experience in a reputable hospital or busy medical facility.',
      'High clinical accuracy in prescribing, charting, and diagnostic interpretation; commitment to evidence-based medicine and continuous learning.',
    ],
  },
  {
    title: 'Nursing Officer',
    image: 'https://images.pexels.com/photos/6129104/pexels-photo-6129104.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    imageAlt: 'Black nurse in a hospital',
    dept: 'Nursing Services',
    type: 'Full-time',
    deadline: APPLY_DEADLINE,
    description: 'Provide safe, comprehensive, and patient-centred nursing care through clinical assessment, monitoring, treatment, and health education. Work closely with the multidisciplinary healthcare team to oversee ward operations and mentor junior nursing staff. Reports to: Head of Nursing.',
    responsibilities: [
      'Direct Patient Care: Perform clinical nursing duties, administer treatments, and monitor patient progress in strict adherence to hospital protocols.',
      'Ward Management & Supervision: Ensure smooth daily operations across wards/units by allocating duties to junior nursing staff and conducting performance appraisals.',
      'Resource & Inventory Control: Maintain adequate ward stock levels for medical equipment, supplies, and pharmaceuticals while ensuring safe custody.',
      'Patient & Family Education: Deliver clear health education, disease prevention guidance, and emotional counseling to patients and their families.',
      'Professional Standards: Uphold the nursing code of ethics, infection prevention controls, and patient confidentiality at all times.',
    ],
    qualifications: [
      'Bachelor of Science in Nursing (BSN) from a recognized university.',
      'Full registration and a valid annual practising licence from the Uganda Nurses and Midwives Council (UNMC).',
      'At least 2 years of clinical nursing experience in a busy inpatient or outpatient hospital setting.',
      'Strong clinical judgment, patient assessment, and emergency response skills; compassionate, patient-first bedside manner.',
    ],
  },
  {
    title: 'Hospital Radiographer',
    image: 'https://images.pexels.com/photos/8770714/pexels-photo-8770714.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    imageAlt: 'Radiology imaging scan on a medical monitor',
    dept: 'Imaging & Radiology',
    type: 'Full-time',
    deadline: APPLY_DEADLINE,
    description: 'Perform high-quality diagnostic imaging - including X-rays and Ultrasound scans - to support accurate clinical diagnoses. You will ensure strict radiation safety, maintain imaging equipment, and provide reassuring care to patients throughout their procedures. Reports to: Medical Director.',
    responsibilities: [
      'Diagnostic Imaging: Perform accurate X-ray and Ultrasound procedures, evaluating image quality before submitting reports to clinicians.',
      'Patient Care & Triage: Prioritize urgent cases, explain imaging procedures clearly to patients, and ensure their comfort and dignity.',
      'Radiation Safety: Strictly enforce radiation protection protocols to safeguard patients, visitors, and staff from unnecessary exposure.',
      'Equipment & Quality Control: Conduct routine calibration, daily quality control checks, and preventive maintenance on imaging machines.',
      'Records & Inventory: Maintain accurate digital imaging records (RIS/PACS) and requisition radiology consumables in a timely manner.',
    ],
    qualifications: [
      "Diploma or Bachelor's degree in Medical Radiography from a recognized institution.",
      'Full registration and a valid annual practising licence from the Allied Health Professionals Council (AHPC).',
      'At least 3 years of hands-on experience performing both X-rays and Ultrasound scans.',
      'Strong command of human anatomy, pathology, and radiographic positioning; proficiency with digital Radiology Information Systems (RIS).',
    ],
  },
  {
    title: 'Medical Laboratory Technician',
    image: 'https://images.pexels.com/photos/3825541/pexels-photo-3825541.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    imageAlt: 'Medical laboratory professional analyzing samples',
    dept: 'Laboratory Services',
    type: 'Full-time',
    deadline: APPLY_DEADLINE,
    description: 'Deliver timely, accurate diagnostic test results that guide clinical decision-making. You will collect and process specimens, operate analytical equipment, and uphold strict biosafety and quality control standards. Reports to: Medical Director.',
    responsibilities: [
      'Sample Processing & Analysis: Collect, label, and process biological specimens (blood, urine, tissue, etc.) and perform routine and specialized diagnostic assays.',
      'Quality Control & Calibration: Run daily internal quality controls (IQC), calibrate laboratory analyzers, and ensure all results meet established accuracy standards.',
      'Data Management: Record and validate test results accurately in the Laboratory Information Management System (LIMS) and flag critical values to clinicians immediately.',
      'Biosafety & Infection Control: Maintain sterile workspaces, follow strict infection prevention protocols, and manage biohazardous waste disposal safely.',
      'Inventory & Equipment Care: Perform routine preventive maintenance on lab equipment and track reagent stock levels to prevent testing interruptions.',
    ],
    qualifications: [
      'Diploma in Medical Laboratory Technology from a recognized institution (additional specialized certifications are an added advantage).',
      'Full registration and a valid annual practising licence from the Allied Health Professionals Council (AHPC).',
      'At least 2 years of hands-on experience in a busy clinical diagnostic laboratory.',
      'Exceptional analytical precision and attention to detail; strong knowledge of laboratory quality management systems and biosafety.',
    ],
  },
  {
    title: 'Pharmacy Technician',
    image: 'https://images.pexels.com/photos/30678215/pexels-photo-30678215.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    imageAlt: 'African pharmacist assisting customers in a pharmacy',
    dept: 'Pharmacy',
    type: 'Full-time',
    deadline: APPLY_DEADLINE,
    description: 'Working under the supervision of the Pharmacist, ensure the safe, accurate, and efficient dispensing of medications. You will manage pharmacy inventory, process insurance claims, and provide attentive frontline service to patients. Reports to: Head Pharmacist / Medical Director.',
    responsibilities: [
      'Dispensing & Patient Support: Accurately measure, package, and label prescription medications, verify dosages, and escalate clinical drug inquiries to the Pharmacist.',
      'Inventory & Expiry Control: Monitor daily stock levels, restock shelves, maintain cold-chain logs, and proactively remove near-expiry medications.',
      'Insurance & Billing: Verify patient medical insurance coverage, process claims accurately, and resolve pharmacy billing queries.',
      'Record Keeping: Maintain accurate dispensing logs and controlled-substance registers in compliance with National Drug Authority (NDA) guidelines.',
    ],
    qualifications: [
      'Diploma in Pharmacy from a recognized institution.',
      'Full registration and a valid annual practicing license from the Allied Health Professionals Council (AHPC).',
      'At least 2 years of dispensing experience in a hospital or busy retail pharmacy.',
      'High numerical accuracy and strong knowledge of pharmacology and medical terminology; proficiency in pharmacy inventory and billing software.',
    ],
  },
]

function safeFileName(name) {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_')
}

async function uploadPdf(file, folder) {
  const path = `${folder}/${Date.now()}-${safeFileName(file.name)}`
  const { error } = await supabase.storage.from('applications').upload(path, file, {
    contentType: file.type || 'application/pdf',
    upsert: false,
  })
  if (error) throw error
  return path
}

function ApplyModal({ job, onClose }) {
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    qualifications: '',
    experience: '',
    cover_letter: '',
  })
  const [cvFile, setCvFile] = useState(null)
  const [docsFile, setDocsFile] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!supabase) {
      setError('Application system is not connected yet. Please try again later.')
      return
    }
    if (!cvFile) {
      setError('Please upload your CV (PDF).')
      return
    }
    if (cvFile.type !== 'application/pdf') {
      setError('CV must be a PDF file.')
      return
    }
    if (docsFile && docsFile.type !== 'application/pdf') {
      setError('Academic documents must be a PDF file.')
      return
    }

    setSubmitting(true)
    try {
      const folder = `${safeFileName(job.title)}/${safeFileName(form.full_name || 'applicant')}`
      const cv_path = await uploadPdf(cvFile, folder)
      const documents_path = docsFile ? await uploadPdf(docsFile, folder) : null

      const { error: insertError } = await supabase.from('applications').insert({
        position: job.title,
        full_name: form.full_name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        qualifications: form.qualifications.trim(),
        experience: form.experience.trim(),
        cover_letter: form.cover_letter.trim(),
        cv_path,
        documents_path,
        status: 'New',
      })
      if (insertError) throw insertError

      setDone(true)
    } catch (err) {
      setError(err.message || 'Failed to submit application. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 p-5 border-b border-gray-100">
          <div>
            <h3 className="text-lg font-bold text-blue-900">Apply for {job.title}</h3>
            <p className="text-sm text-gray-500 mt-1">Submit your application directly through CuraNova Hospital.</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500">
            <X size={18} />
          </button>
        </div>

        <div className="p-5">
          {done ? (
            <div className="py-8 text-center">
              <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-green-600" size={28} />
              </div>
              <h4 className="text-xl font-bold text-blue-900 mb-2">Application submitted</h4>
              <p className="text-gray-600 text-sm max-w-md mx-auto">
                Thank you for applying for <span className="font-medium">{job.title}</span>. Your application has been received by CuraNova Hospital. Our recruitment team will contact shortlisted candidates.
              </p>
              <button onClick={onClose} className="mt-6 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700">
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700 text-sm">
                  <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full name *</label>
                  <input required value={form.full_name} onChange={e => setForm({ ...form, full_name: e.target.value })} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500" placeholder="Your full name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                  <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500" placeholder="you@example.com" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone number *</label>
                  <input required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500" placeholder="07XX XXX XXX" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Position applied for</label>
                  <input value={job.title} readOnly className="w-full border border-gray-200 bg-gray-50 rounded-xl px-3 py-2.5 text-sm text-gray-700" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Qualifications *</label>
                <textarea required value={form.qualifications} onChange={e => setForm({ ...form, qualifications: e.target.value })} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500 min-h-20" placeholder="Your academic qualifications and licences" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Experience *</label>
                <textarea required value={form.experience} onChange={e => setForm({ ...form, experience: e.target.value })} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500 min-h-20" placeholder="Relevant work experience" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cover letter (optional)</label>
                <textarea value={form.cover_letter} onChange={e => setForm({ ...form, cover_letter: e.target.value })} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500 min-h-24" placeholder="Brief cover letter" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">CV (PDF) *</label>
                  <label className="flex items-center gap-2 w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm cursor-pointer hover:bg-gray-50">
                    <Upload size={16} className="text-gray-400" />
                    <span className="text-gray-600 truncate">{cvFile ? cvFile.name : 'Upload CV (PDF)'}</span>
                    <input type="file" accept="application/pdf,.pdf" className="hidden" onChange={e => setCvFile(e.target.files?.[0] || null)} />
                  </label>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Academic documents (PDF)</label>
                  <label className="flex items-center gap-2 w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm cursor-pointer hover:bg-gray-50">
                    <Upload size={16} className="text-gray-400" />
                    <span className="text-gray-600 truncate">{docsFile ? docsFile.name : 'Upload documents (PDF)'}</span>
                    <input type="file" accept="application/pdf,.pdf" className="hidden" onChange={e => setDocsFile(e.target.files?.[0] || null)} />
                  </label>
                </div>
              </div>

              <p className="text-xs text-gray-500">By submitting, you confirm the information provided is accurate. Your documents will be reviewed by the CuraNova recruitment team.</p>

              <div className="flex items-center gap-3 pt-2">
                <button type="submit" disabled={submitting} className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold rounded-xl transition-all">
                  {submitting ? 'Submitting...' : 'Submit Application'}
                </button>
                <button type="button" onClick={onClose} className="px-5 py-2.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-200">
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

function JobCard({ job, onApply }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all">
      <button
        className="w-full text-left p-5 sm:p-7 flex items-start justify-between gap-4 hover:bg-blue-50/50 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <div className="flex gap-4 items-start">
          <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 shadow-md border border-gray-100 bg-gray-100">
            <img src={job.image} alt={job.imageAlt || job.title} loading="lazy" className="w-full h-full object-cover" />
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
              <h4 className="font-semibold text-blue-900 text-sm mb-2">Role Overview</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{job.description}</p>
            </div>
            {job.responsibilities && (
              <div>
                <h4 className="font-semibold text-blue-900 text-sm mb-2">Key Responsibilities</h4>
                <ul className="space-y-1.5">
                  {job.responsibilities.map((r) => (
                    <li key={r} className="flex gap-2 text-sm text-gray-500">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-2" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <h4 className="font-semibold text-blue-900 text-sm mb-2">Qualifications & Experience</h4>
              <ul className="space-y-1.5">
                {job.qualifications.map((q) => (
                  <li key={q} className="flex gap-2 text-sm text-gray-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-2" />
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-blue-900 text-sm mb-2">How to Apply</h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                Apply online using the <span className="font-medium text-gray-700">Apply Now</span> button below. Submit your application details and upload your CV (PDF). You may also upload a single merged PDF containing your academic certificates and valid annual practising licences (UMDPC / UNMC / AHPC, as applicable).
              </p>
            </div>
            <button
              onClick={() => onApply(job)}
              className="inline-block px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-blue-600/25 hover:-translate-y-0.5"
            >
              Apply Now
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default function CareersPage() {
  const [applyJob, setApplyJob] = useState(null)

  return (
    <>
      <PageHero
        tag="Careers"
        title="Join Our Team"
        subtitle="Be part of a team building a hospital where modern medicine meets compassionate healing."
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-8">
            <span className="section-tag">Open Positions</span>
            <h2 className="text-3xl font-bold text-blue-900 mb-3">Current Vacancies</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-sm leading-relaxed">
              CuraNova Hospital is a modern, 100-bed healthcare facility in Kitara, Wakiso District (along the Kampala-Entebbe Highway).
              We are seeking agile, visionary leaders and dedicated healthcare professionals to build our clinical, operational, and service foundations.
              Click on any position to view the full details and apply online.
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 sm:p-6 mb-8">
            <h3 className="font-semibold text-blue-900 mb-4">How to apply (all positions)</h3>
            <ul className="text-sm text-gray-600 space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-2" />
                <span>Click <span className="font-medium text-gray-700">Apply Now</span> on the position you want and complete the online application form.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-2" />
                <span>Upload your <span className="font-medium text-gray-700">CV (PDF)</span> and a single merged PDF of your academic certificates and valid annual practising licences (UMDPC / UNMC / AHPC, as applicable).</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-2" />
                <span>Applications are reviewed by the CuraNova recruitment team through the admin portal. Shortlisted candidates will be contacted.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-2" />
                <span>Application deadline: <span className="font-medium text-gray-700">{APPLY_DEADLINE}</span>.</span>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <a href={`mailto:${APPLY_EMAIL}`} className="inline-flex items-center gap-2 text-blue-700 font-medium hover:underline">
                <Mail size={15} /> {APPLY_EMAIL}
              </a>
              <a href="tel:+256746431489" className="inline-flex items-center gap-2 text-blue-700 font-medium hover:underline">
                <Phone size={15} /> 0746 431 489
              </a>
              <a href="tel:+256790466559" className="inline-flex items-center gap-2 text-blue-700 font-medium hover:underline">
                <Phone size={15} /> 0790 466 559
              </a>
            </div>
          </div>

          <div className="space-y-4">
            {jobs.map((job) => <JobCard key={job.title} job={job} onApply={setApplyJob} />)}
          </div>

          <p className="text-xs text-gray-400 mt-8 text-center">
            CuraNova Hospital is an equal opportunity employer. Only shortlisted candidates will be contacted.
          </p>

          <div className="mt-8 bg-gradient-to-br from-blue-900 to-blue-700 rounded-3xl p-6 sm:p-8 text-center shadow-2xl shadow-blue-900/30">
            <h3 className="text-xl font-bold text-white mb-3">Have a question about a role?</h3>
            <p className="text-blue-200 text-sm mb-6 max-w-md mx-auto">
              Reach out to our recruitment team and we'll be happy to assist.
            </p>
            <a
              href={`mailto:${APPLY_EMAIL}`}
              className="inline-block px-7 py-3 bg-white text-blue-700 font-semibold rounded-xl hover:bg-blue-50 transition-colors shadow-lg"
            >
              Contact Recruitment
            </a>
          </div>
        </div>
      </section>

      {applyJob && <ApplyModal job={applyJob} onClose={() => setApplyJob(null)} />}
    </>
  )
}
