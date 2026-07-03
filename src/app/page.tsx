import Navbar        from '@/components/Navbar'
import Hero          from '@/components/Hero'
import Stats         from '@/components/Stats'
import Services      from '@/components/Services'
import Work          from '@/components/Work'
import Products      from '@/components/Products'
import WhyUs         from '@/components/WhyUs'
import About         from '@/components/About'
import Testimonials  from '@/components/Testimonials'
import CTABanner     from '@/components/CTABanner'
import Contact       from '@/components/Contact'
import Footer        from '@/components/Footer'
import RevealOnScroll from '@/components/RevealOnScroll'

export default function Home() {
  return (
    <>
      <RevealOnScroll />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Work />
        <Products />
        <WhyUs />
        <About />
        <Testimonials />
        <CTABanner />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
