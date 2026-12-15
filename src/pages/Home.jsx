import Hero from '../components/Hero'
import DepartmentsPreview from '../components/DepartmentsPreview'
import DoctorsPreview from '../components/DoctorsPreview'
import WhyChooseUs from '../components/WhyChooseUs'
import HomeContact from '../components/HomeContact'
import nightview from '../assets/nightview.jpeg'
import goodsideview from '../assets/goodsideview.jpeg'
import sideview from '../assets/sideview.jpeg'
import reception from '../assets/reception1.jpeg'

export default function Home() {
  return (
    <>
      <Hero />
      <section className="relative">
        <img
          src={reception}
          alt="CuraNova Hospital reception"
          className="w-full h-[320px] sm:h-[420px] lg:h-[520px] object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
      </section>
      <DepartmentsPreview />
      <section className="relative">
        <img
          src={goodsideview}
          alt="CuraNova Hospital side view"
          className="w-full h-[320px] sm:h-[420px] lg:h-[520px] object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
      </section>
      <DoctorsPreview />
      <WhyChooseUs />
      <section className="relative">
        <img
          src={sideview}
          alt="CuraNova Hospital side view"
          className="w-full h-[320px] sm:h-[420px] lg:h-[520px] object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
      </section>
      <HomeContact />
      <section className="relative">
        <img
          src={nightview}
          alt="CuraNova Hospital night view"
          className="w-full h-[320px] sm:h-[420px] lg:h-[520px] object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
      </section>
    </>
  )
}
