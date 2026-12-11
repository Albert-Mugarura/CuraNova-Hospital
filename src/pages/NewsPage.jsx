import PageHero from '../components/PageHero'
import { Calendar, Tag } from 'lucide-react'

const news = [
  {
    date: 'December 2024',
    category: 'Announcement',
    title: 'CuraNova Hospital Now Open',
    excerpt: 'We are proud to announce the official opening of CuraNova Hospital in Kitara, Wakiso District (along the Kampala–Entebbe Highway). Our doors are now open 24 hours a day, 7 days a week, ready to serve the community.',
    full: 'CuraNova Hospital has officially opened its doors to patients in Kitara, Wakiso District (along the Kampala–Entebbe Highway). The hospital offers a full range of medical services including emergency care, outpatient consultations, surgery, maternity, laboratory and pharmacy services. We welcome all patients and look forward to serving the community.',
  },
  {
    date: 'December 2024',
    category: 'Services',
    title: '24/7 Emergency Services Now Available',
    excerpt: 'Our emergency and casualty department is fully operational, providing round-the-clock care for all urgent and critical medical cases.',
    full: 'CuraNova Hospital\'s Emergency & Casualty department is now fully operational. Our trained emergency team is available 24 hours a day, 7 days a week to handle all urgent and critical cases. Patients requiring emergency care can walk in at any time or call 0746 431 489 / 0790 466 559.',
  },
  {
    date: 'January 2025',
    category: 'Community',
    title: 'Free Health Screening Camp — January 2025',
    excerpt: 'CuraNova Hospital will be hosting a free community health screening camp in January 2025. Services will include blood pressure checks, blood sugar testing and general health consultations.',
    full: 'As part of our commitment to community health, CuraNova Hospital will host a free health screening camp in January 2025. The camp will offer blood pressure monitoring, blood sugar testing, BMI assessment and general health consultations at no cost. All community members are welcome. Date and venue to be confirmed — follow our updates for details.',
  },
  {
    date: 'January 2025',
    category: 'Careers',
    title: 'We Are Hiring — Join the CuraNova Team',
    excerpt: 'CuraNova Hospital is recruiting qualified healthcare professionals including nurses, laboratory technicians and administrative staff. View open positions on our Careers page.',
    full: 'CuraNova Hospital is growing and we are looking for dedicated, qualified healthcare professionals to join our team. Current vacancies include Registered Nurses, Laboratory Technicians and a Receptionist. Visit our Careers page for full job descriptions and application instructions.',
  },
]

export default function NewsPage() {
  return (
    <>
      <PageHero
        tag="News & Updates"
        title="Latest News"
        subtitle="Stay informed with the latest announcements, events and updates from CuraNova Hospital."
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="space-y-5">
            {news.map(({ date, category, title, excerpt, full }) => (
              <article key={title} className="card-3d bg-white rounded-2xl border border-gray-100 p-8 group cursor-default relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-blue-400/0 group-hover:from-blue-600/3 group-hover:to-blue-400/3 transition-all duration-500 rounded-2xl" />
                <div className="relative">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="flex items-center gap-1.5 text-xs text-gray-400">
                      <Calendar size={12} /> {date}
                    </span>
                    <span className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full border border-blue-100">
                      <Tag size={10} /> {category}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-blue-900 mb-3">{title}</h2>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{excerpt}</p>
                  <details className="group/details">
                    <summary className="text-blue-600 text-sm font-semibold cursor-pointer hover:text-blue-700 transition-colors list-none">
                      Read more
                    </summary>
                    <p className="text-gray-500 text-sm leading-relaxed mt-3 pt-3 border-t border-gray-100">{full}</p>
                  </details>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
