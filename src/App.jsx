import Contact from './components/Contact.jsx'
import Experience from './components/Experience.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Skills from './components/Skills.jsx'
import TechStrip from './components/TechStrip.jsx'
import Work from './components/Work.jsx'
import { links, profile } from './data.js'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TechStrip />
        <Services />
        <Skills />
        <Experience />
        <Work />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap footer__inner">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span className="muted">Built with React and Vite</span>
          <a href={`mailto:${links.email}`}>{links.email}</a>
        </div>
      </footer>
    </>
  )
}
