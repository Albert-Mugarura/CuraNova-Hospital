import PageHero from '../components/PageHero'
import Services from '../components/Services'
import WhyChooseUs from '../components/WhyChooseUs'

export default function ServicesPage() {
  return (
    <>
      <PageHero
        tag="Medical Services"
        title="Our Services"
        subtitle="A full spectrum of healthcare services — from routine check-ups to complex procedures."
      />
      <Services />
      <WhyChooseUs />
    </>
  )
}
