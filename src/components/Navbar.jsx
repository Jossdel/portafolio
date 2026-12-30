import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle.jsx";

const enlaces = [
  { href: "#inicio", label: "Inicio" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const [activo, setActivo] = useState("#inicio");
  const [conScroll, setConScroll] = useState(false);

  // Resalta el enlace de la sección visible
  useEffect(() => {
    const secciones = enlaces
      .map((e) => document.querySelector(e.href))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((en) => {
          if (en.isIntersecting) setActivo(`#${en.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    secciones.forEach((s) => observer.observe(s));

    const onScroll = () => setConScroll(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Menú móvil: Escape para cerrar y bloquea el scroll de fondo
  useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : "";
    if (!abierto) return;
    const onKey = (e) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [abierto]);

  return (
    <nav
      className={`navbar ${conScroll ? "is-scroll" : ""} ${abierto ? "is-abierto" : ""}`}
      aria-label="Principal"
    >
      <div className="navbar-interior">
        <a href="#inicio" className="navbar-marca" onClick={() => setAbierto(false)}>
          JOSUE<span className="navbar-marca-punto">.</span>
        </a>

        <ul id="navbar-menu" className="navbar-links">
          {enlaces.map((e, i) => (
            <li key={e.href} style={{ "--i": i }}>
              <a
                href={e.href}
                className={activo === e.href ? "is-activo" : ""}
                aria-current={activo === e.href ? "true" : undefined}
                onClick={() => setAbierto(false)}
              >
                <span className="navbar-indice">0{i + 1}</span>
                {e.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar-acciones">
          <ThemeToggle />
          <button
            className="navbar-toggle"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={abierto}
            aria-controls="navbar-menu"
            onClick={() => setAbierto((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </nav>
  );
}
