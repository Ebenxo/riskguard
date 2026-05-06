import { Navbar }      from '../components/sections/Navbar'
import { Hero }        from '../components/sections/Hero'
import { Problem }     from '../components/sections/Problem'
import { HowItWorks }  from '../components/sections/HowItWorks'
import { Pricing }     from '../components/sections/Pricing'
import { Solution }    from '../components/sections/Solution'
import { Features }    from '../components/sections/Features'
import { SocialProof } from '../components/sections/SocialProof'
import { FAQ }         from '../components/sections/FAQ'
import { FinalCTA }    from '../components/sections/FinalCTA'
import { Footer }      from '../components/sections/Footer'

export function Landing() {
  return (
    <div className="relative min-h-screen bg-bg-base text-ink-primary overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Pricing />
        <Solution />
        <Features />
        <SocialProof />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
