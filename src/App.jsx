import Particles from './components/Particles'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Certificates from './sections/Certificates'
import Contact from './sections/Contact'
import Tecnologias from './sections/Tecnologias'

export default function App() {
  return (
    <>
      <Particles />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Tecnologias />
        <Skills />
        <Experience />
        <Projects />
        <Certificates />
        <Contact />
      </main>
    </>
  )
}