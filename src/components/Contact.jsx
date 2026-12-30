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

// El correo se arma solo al hacer clic: no aparece en la página ni en el HTML.
const armarCorreo = () => `${perfil.correo.usuario}@${perfil.correo.dominio}`;

// Sin formulario: no hay integración de envío funcional (el sitio es estático).
export default function Contact() {
  const [copiado, setCopiado] = useState(false);

  function escribir() {
    window.location.href = `mailto:${armarCorreo()}`;
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText(armarCorreo());
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      escribir();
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
            <button
              type="button"
              className="boton boton--primario contacto-escribir"
              onClick={escribir}
            >
              <IconMail />
              Escribir por correo
            </button>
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
