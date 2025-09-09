import { Navbar } from "../Components/Navbar"
import { Hero } from "../Sections/Hero"
import { EventsShowcase } from "../Sections/EventsShowcase"
import ServicesSection from "../Sections/Services"
import Testimonials from "../Sections/Testimonials"
import { Contact } from "../Sections/Contact"
import { Footer } from "../Components/Footer"

export const LandingPage = () => {
  return (
  <>
    <Navbar />
    <Hero />
     <EventsShowcase />
     <ServicesSection />
      <Testimonials />
      <Contact/>
      <Footer /> 

  </>
  )
}
