import AboutCoach from "@/about"
import CTASection from "@/calltoaction"
import FAQSection from "@/faq"
import Footer from "@/footer"
import Hero from "@/hero"
import Navbar from "@/navbar"
import PainPoints from "@/painpoints"
import Services from "@/services"
import TestimonialsSection from "@/testimonials"
import CaseStudy from "@/testimonials"
import WhyWorkWithMe from "@/whywork"
import { Footprints } from "lucide-react"

export default function Home() {
  return (

    <>
    <Navbar />
    <Hero />
    <AboutCoach />
    <Services />
    <PainPoints />
    <WhyWorkWithMe />
    <TestimonialsSection />
    
    <CTASection />
    <FAQSection />
    <Footer />
    
    
    </>
   
  )


}
