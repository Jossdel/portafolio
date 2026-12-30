import { useRef, useState } from "react";
import { proyectos } from "../data.js";
import SectionHeader from "./SectionHeader.jsx";
import { IconFlecha, IconGithub } from "./Icons.jsx";

const PENDIENTE = "Pendiente";

function Carrusel({ imagenes, titulo }) {
  const [indice, setIndice] = useState(0);
  const inicioX = useRef(null);
  const total = imagenes.length;
  const ir = (i) => setIndice((i + total) % total);

  return (
    <div
      className="carrusel"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") ir(indice - 1);
        if (e.key === "ArrowRight") ir(indice + 1);
      }}
      onTouchStart={(e) => (inicioX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (inicioX.current === null) return;
        const dx = e.changedTouches[0].clientX - inicioX.current;
        if (Math.abs(dx) > 40) ir(indice + (dx < 0 ? 1 : -1));
        inicioX.current = null;
      }}
    >
      <div
        className="carrusel-pista"
        style={{ transform: `translateX(-${indice * 100}%)` }}
      >
        {imagenes.map((img, i) => (
          <div key={i} className="carrusel-slide" aria-hidden={i !== indice}>
            <img
              src={img.imagen}
              alt={img.nota || `${titulo} — captura ${i + 1}`}
              loading="lazy"
              draggable="false"
            />
          </div>
        ))}
      </div>

      {total > 1 && (
        <div className="carrusel-controles">
          <span className="carrusel-nota">{imagenes[indice].nota}</span>
          <div className="carrusel-puntos" role="tablist" aria-label="Capturas">
            {imagenes.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === indice}
                aria-label={`Captura ${i + 1}`}
                className={i === indice ? "is-activo" : ""}
                onClick={() => ir(i)}
              />
            ))}
          </div>
          <button
            className="carrusel-btn"
            onClick={() => ir(indice - 1)}
            aria-label={`Captura anterior de ${titulo}`}
          >
            ←
          </button>
          <button
            className="carrusel-btn"
            onClick={() => ir(indice + 1)}
            aria-label={`Captura siguiente de ${titulo}`}
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}

// Espacio reservado para proyectos sin captura todavía
function Marcador({ nombre }) {
  return (
    <div className="marcador" aria-hidden="true">
      <span className="marcador-nombre">{nombre}</span>
      <span className="marcador-etiqueta">Captura pendiente</span>
    </div>
  );
}

function Pendiente({ children = PENDIENTE }) {
  return <span className="pendiente">{children}</span>;
}

function ProyectoCard({ p, indice }) {
  const tieneImagenes = p.imagenes?.length > 0;
  const enPreparacion = !p.descripcion;

  return (
    <article
      className={`card proyecto proyecto--${p.tamano} ${enPreparacion ? "proyecto--pendiente" : ""}`}
      data-reveal
      data-reveal-delay={Math.min(indice, 3)}
    >
      <div className="proyecto-media">
        {tieneImagenes ? (
          <Carrusel imagenes={p.imagenes} titulo={p.nombre} />
        ) : (
          <Marcador nombre={p.nombre} />
        )}
      </div>

      <div className="proyecto-cuerpo">
        <div className="proyecto-cabecera">
          <span className="proyecto-indice">{String(indice + 1).padStart(2, "0")}</span>
          <span className="proyecto-meta">
            {p.anio ?? <Pendiente>Año pendiente</Pendiente>}
            {p.rol && <> · {p.rol}</>}
          </span>
          {enPreparacion && <span className="insignia">En preparación</span>}
        </div>

        <h3 className="proyecto-nombre">{p.nombre}</h3>
        {p.subtitulo && <p className="proyecto-subtitulo">{p.subtitulo}</p>}

        <p className="proyecto-descripcion">
          {p.descripcion ?? <Pendiente>Descripción pendiente</Pendiente>}
        </p>

        <ul className="proyecto-tecnologias" aria-label="Tecnologías">
          {p.tecnologias.length > 0 ? (
            p.tecnologias.map((t) => <li key={t}>{t}</li>)
          ) : (
            <li className="is-pendiente">Tecnologías pendientes</li>
          )}
        </ul>

        <div className="proyecto-enlaces">
          {p.repositorio ? (
            <a
              href={p.repositorio}
              target="_blank"
              rel="noopener noreferrer"
              className="enlace-flecha"
            >
              <IconGithub /> Repositorio <IconFlecha />
            </a>
          ) : (
            <Pendiente>Repositorio pendiente</Pendiente>
          )}
          {p.demo && (
            <a
              href={p.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="enlace-flecha"
            >
              Ver demo <IconFlecha />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectGallery() {
  return (
    <section className="seccion" id="proyectos" aria-labelledby="proyectos-titulo">
      <SectionHeader
        numero="02"
        etiqueta="Proyectos"
        titulo="Trabajo seleccionado"
        id="proyectos-titulo"
      >
        {proyectos.length} proyectos · sistemas, APIs y aplicaciones web
      </SectionHeader>

      <p className="bento-pista" aria-hidden="true">
        Desliza para ver más →
      </p>
      <div className="bento">
        {proyectos.map((p, i) => (
          <ProyectoCard key={p.id} p={p} indice={i} />
        ))}
      </div>
    </section>
  );
}
