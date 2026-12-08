import PageHero from '../components/PageHero'
import Contact from '../components/Contact'
import Location from '../components/Location'

export default function ContactPage() {
  return (
    <>
      <PageHero
        tag="Contact Us"
        title="Get In Touch"
        subtitle="We are always here — reach out to book an appointment, ask a question or find us."
      />
      <Contact />
      <Location />
    </>
  )
}
