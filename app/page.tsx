import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Destinations } from "@/components/destinations"
import { About } from "@/components/about"
import { Packages } from "@/components/packages"
import { Testimonials } from "@/components/testimonials"
import { CtaBanner } from "@/components/cta-banner"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { WhatsappButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Destinations />
      <About />
      <Packages />
      <Testimonials />
      <CtaBanner />
      <Contact />
      <Footer />
      <WhatsappButton />
    </main>
  )
}
