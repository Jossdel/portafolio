import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Experience from './components/Experience.jsx'
import ProjectGallery from './components/ProjectGallery.jsx'
import Technologies from './components/Technologies.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import './App.css'

export default function App() {
  return (
    <>
      <Navbar />
      <div className="page">
        <Hero />
        <Experience />
        <ProjectGallery />
        <Technologies />
        <About />
        <Contact />
        <footer className="footer">
          <p>© {new Date().getFullYear()} — hecho a mano</p>
        </footer>
      </div>
    </>
  )
}
