import { useState } from "react";
import { perfil } from "../data.js";
import SectionHeader from "./SectionHeader.jsx";
import {
  IconCheck,
  IconCopiar,
  IconFlecha,
  IconGithub,
  IconLinkedin,
  IconMail,
} from "./Icons.jsx";

// Sin formulario: no hay integración de envío funcional (el sitio es estático).
export default function Contact() {
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(perfil.email);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      window.location.href = `mailto:${perfil.email}`;
    }
  }

  return (
    <section className="seccion" id="contacto" aria-labelledby="contacto-titulo">
      <SectionHeader
        numero="04"
        etiqueta="Contacto"
        titulo="Hablemos"
        id="contacto-titulo"
      />

      <div className="contacto">
        <div className="card contacto-principal" data-reveal>
          <p className="contacto-invitacion">
            ¿Tienes un proyecto, una idea o una vacante?{" "}
            <span>Construyámoslo juntos.</span>
          </p>

          <div className="contacto-email">
            <a href={`mailto:${perfil.email}`} className="contacto-email-enlace">
              <IconMail />
              {perfil.email}
            </a>
            <button
              type="button"
              className={`boton boton--fantasma contacto-copiar ${copiado ? "is-copiado" : ""}`}
              onClick={copiar}
              aria-live="polite"
            >
              {copiado ? <IconCheck /> : <IconCopiar />}
              {copiado ? "Copiado" : "Copiar correo"}
            </button>
          </div>
        </div>

        <a
          className="card contacto-red"
          href={`https://github.com/${perfil.usuarioGithub}`}
          target="_blank"
          rel="noopener noreferrer"
          data-reveal
          data-reveal-delay="1"
        >
          <IconGithub width="26" height="26" />
          <span className="contacto-red-nombre">GitHub</span>
          <span className="contacto-red-usuario">@{perfil.usuarioGithub}</span>
          <IconFlecha className="contacto-red-flecha" />
        </a>

        <a
          className="card contacto-red"
          href={perfil.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          data-reveal
          data-reveal-delay="2"
        >
          <IconLinkedin width="26" height="26" />
          <span className="contacto-red-nombre">LinkedIn</span>
          <span className="contacto-red-usuario">in/josuedelgadillozorrilla</span>
          <IconFlecha className="contacto-red-flecha" />
        </a>
      </div>
    </section>
  );
}
