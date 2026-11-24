import { About } from '@/components/site/about'
import { Contact } from '@/components/site/contact'
import { Effects } from '@/components/site/effects'
import { Faq } from '@/components/site/faq'
import { Footer } from '@/components/site/footer'
import { Hero } from '@/components/site/hero'
import { Marquee } from '@/components/site/marquee'
import { Navbar } from '@/components/site/navbar'
import { Process } from '@/components/site/process'
import { Services } from '@/components/site/services'
import { Skills } from '@/components/site/skills'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Process />
        <Skills />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Effects />
    </>
  )
}
