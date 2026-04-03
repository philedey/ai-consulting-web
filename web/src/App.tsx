import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { GrainOverlay } from './components/visual/GrainOverlay'
import { About } from './components/sections/About'
import { CaseStudies } from './components/sections/CaseStudies'
import { Contact } from './components/sections/Contact'
import { Hero } from './components/sections/Hero'
import { Pricing } from './components/sections/Pricing'
import { Problems } from './components/sections/Problems'
import { Process } from './components/sections/Process'
import { Services } from './components/sections/Services'
import { TechStack } from './components/sections/TechStack'
import { MotionRoot } from './providers/MotionRoot'

function App() {
  return (
    <MotionRoot>
      <div className="relative min-h-svh bg-stone-50">
        <GrainOverlay />
        <a
          href="#main"
          className="absolute left-[-9999px] top-4 z-[100] rounded-md bg-white px-4 py-2 text-navy-900 shadow-lg focus:left-4 focus:outline-none"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main" className="relative z-10">
          <Hero />
          <Problems />
          <Services />
          <Process />
          <CaseStudies />
          <TechStack />
          <About />
          <Pricing />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionRoot>
  )
}

export default App
