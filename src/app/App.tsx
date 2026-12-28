import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { Footer } from '../components/layout/Footer.tsx'
import { Header } from '../components/layout/Header.tsx'
import { SloganBand } from '../components/layout/SloganBand.tsx'
import { WhatsAppButton } from '../components/layout/WhatsAppButton.tsx'
import { useInitialScroll } from '../hooks/useInitialScroll.ts'
import { About } from '../sections/about/About.tsx'
import { Coaches } from '../sections/coaches/Coaches.tsx'
import { Community } from '../sections/community/Community.tsx'
import { Contact } from '../sections/contact/Contact.tsx'
import { Facilities } from '../sections/facilities/Facilities.tsx'
import { Hero } from '../sections/hero/Hero.tsx'
import { Memberships } from '../sections/memberships/Memberships.tsx'
import { Programs } from '../sections/programs/Programs.tsx'
import { Schedule } from '../sections/schedule/Schedule.tsx'

/** Composición principal de la landing. Las secciones se montan dentro de <main>. */
export function App() {
  useInitialScroll()

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <Header />
        <main>
          <Hero />
          <About />
          <SloganBand />
          <Programs />
          <Facilities />
          <Community />
          <Coaches />
          <Schedule />
          <Memberships />
          <Contact />
        </main>
        <Footer />
        <WhatsAppButton />
      </MotionConfig>
    </LazyMotion>
  )
}
