import Seo from '../lib/Seo'
import Hero from '../components/sections/Hero'
import ServicesTeaser from '../components/sections/ServicesTeaser'
import ProcessTimeline from '../components/sections/ProcessTimeline'
import Testimonials from '../components/sections/Testimonials'
import CTABand from '../components/sections/CTABand'
import FAQ from '../components/FAQ'

import { siteConfig } from '../data/siteConfig'

export default function Home() {
  return (
    <>
      <Seo
        title="Home"
        description={siteConfig.description}
        path="/"
      />

      <section id="home-hero">
        <Hero />
      </section>

      <section id="home-services">
        <ServicesTeaser />
      </section>

      <section id="home-process">
        <ProcessTimeline />
      </section>

      <section id="home-testimonials">
        <Testimonials />
      </section>

      <section id="home-faq">
        <FAQ />
      </section>

      <section id="home-cta">
        <CTABand />
      </section>
    </>
  )
}