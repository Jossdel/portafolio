import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import ProjectGallery from "./components/ProjectGallery.jsx";
import Experience from "./components/Experience.jsx";
import Contact from "./components/Contact.jsx";
import useReveal from "./hooks/useReveal.js";
import useSpotlight from "./hooks/useSpotlight.js";
import { perfil } from "./data.js";
import "./App.css";

export default function App() {
  useReveal();
  useSpotlight();

  return (
    <>
      <a href="#contenido" className="saltar">
        Saltar al contenido
      </a>
      <Navbar />
      <div className="page">
        <Hero />
        <main id="contenido">
          <About />
          <ProjectGallery />
          <Experience />
          <Contact />
        </main>
        <footer className="footer">
          <span>
            © {new Date().getFullYear()} {perfil.nombreCompleto}
          </span>
          <span className="footer-centro">Diseñado y desarrollado en Santo Domingo</span>
          <a href="#inicio">Volver arriba ↑</a>
        </footer>
      </div>
    </>
  );
}
