import { sobreMi, tecnologias } from "../data.js";
import SectionHeader from "./SectionHeader.jsx";
import Technologies from "./Technologies.jsx";

export default function About() {
  return (
    <section className="seccion" id="sobre-mi" aria-labelledby="sobre-mi-titulo">
      <SectionHeader
        numero="01"
        etiqueta="Sobre mí"
        titulo="Perfil"
        id="sobre-mi-titulo"
      />

      <div className="about">
        <div className="about-editorial" data-reveal>
          <p className="about-titular">{sobreMi.titular}</p>
          <div className="about-parrafos">
            {sobreMi.parrafos.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div className="card about-areas" data-reveal data-reveal-delay="1">
          <p className="card-etiqueta">Áreas de trabajo</p>
          <ol>
            {sobreMi.areas.map((a, i) => (
              <li key={a}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {a}
              </li>
            ))}
          </ol>
        </div>

        <div className="card about-stack" data-reveal data-reveal-delay="2">
          <div className="card-cabecera">
            <p className="card-etiqueta">Stack técnico</p>
            <span className="card-etiqueta">{tecnologias.length} herramientas</span>
          </div>
          <Technologies />
        </div>
      </div>
    </section>
  );
}
