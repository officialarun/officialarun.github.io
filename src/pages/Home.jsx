import { Contact } from '../components/Common.jsx'
import Experience from '../components/Experience.jsx'
import Hero from '../components/Hero.jsx'
import Services from '../components/Services.jsx'
import Work from '../components/Work.jsx'

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Work />
        <Services />
        <Experience />
      </main>
      <Contact />
    </>
  )
}
