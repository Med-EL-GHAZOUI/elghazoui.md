import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Band from './components/Band.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Certifications from './components/Certifications.jsx'
import Education from './components/Education.jsx'
import Human from './components/Human.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Effects from './components/Effects.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Band />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Education />
        <Human />
        <Contact />
      </main>
      <Footer />
      <Effects />
    </>
  )
}
