import { perfil } from "../data.js";

export default function About() {
  return (
    <section className="about" id="sobre-mi" aria-labelledby="about-titulo">
      <h2 className="seccion-titulo" id="about-titulo">
        Sobre mí
      </h2>
      <div className="about-grid">
        <p className="about-texto">
          Soy {perfil.rol.toLowerCase()} con interés en el desarrollo de
          aplicaciones web de principio a fin. Me especializo en React para el
          frontend y ASP.NET Core para el backend, priorizando el rendimiento,
          la escalabilidad y las buenas prácticas de desarrollo para construir
          soluciones eficientes y mantenibles.
        </p>

        <div className="about-resume">
          <h3>Resume </h3>
          <a
            href="/public/resume/JosueDelgadilloZorrilla.pdf"
            download="JosueDelgadilloZorrilla.pdf"
          >
            Descargar
          </a>
        </div>
      </div>
    </section>
  );
}
