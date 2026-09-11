import { useState } from "react";
import { proyectos } from "../data.js";

function ProjectCarousel({ imagenes, titulo }) {
  const [indice, setIndice] = useState(0);
  const total = imagenes.length;

  const anterior = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIndice((i) => (i - 1 + total) % total);
  };

  const siguiente = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIndice((i) => (i + 1) % total);
  };

  return (
    <div className="proyecto-imagen">
      <div
        className="proyecto-carrusel-track"
        style={{ transform: `translateX(-${indice * 100}%)` }}
      >
        {imagenes.map((img, i) => (
          <div key={i} className="proyecto-carrusel-slide">
            {img.imagen ? (
              <img
                src={img.imagen}
                alt={img.nota || `${titulo} — captura ${i + 1}`}
                className="proyecto-carrusel-img"
                loading="lazy"
              />
            ) : (
              <div
                className="proyecto-carrusel-fallback"
                style={{ background: img.tono }}
              />
            )}
            {img.nota && (
              <span className="proyecto-imagen-nota">{img.nota}</span>
            )}
          </div>
        ))}
      </div>

      {total > 1 && (
        <>
          <button
            className="proyecto-carrusel-btn proyecto-carrusel-btn--prev"
            onClick={anterior}
            aria-label={`Foto anterior de ${titulo}`}
          >
            ‹
          </button>
          <button
            className="proyecto-carrusel-btn proyecto-carrusel-btn--next"
            onClick={siguiente}
            aria-label={`Foto siguiente de ${titulo}`}
          >
            ›
          </button>

          <div className="proyecto-carrusel-dots">
            {imagenes.map((_, i) => (
              <button
                key={i}
                className={`proyecto-carrusel-dot ${i === indice ? "is-activo" : ""}`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIndice(i);
                }}
                aria-label={`Ir a foto ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function ProjectGallery() {
  return (
    <section
      className="galeria"
      id="proyectos"
      aria-labelledby="proyectos-titulo"
    >
      <h2 className="seccion-titulo" id="proyectos-titulo">
        Proyectos
      </h2>
      <div className="galeria-grid">
        {proyectos.map((p) => {
          // Soporta proyectos con "imagenes" (array) o el viejo campo "tono" (único), por si acaso
          const imagenes =
            p.imagenes && p.imagenes.length > 0
              ? p.imagenes
              : [{ tono: p.tono }];

          return (
            <article key={p.id} className={`proyecto proyecto--${p.tamano}`}>
              <ProjectCarousel imagenes={imagenes} titulo={p.titulo} />
              <div className="proyecto-info">
                <span className="proyecto-numero">Plate {p.numero}</span>
                <h3 className="proyecto-titulo">{p.titulo}</h3>
                <p className="proyecto-meta">
                  {p.anio} · {p.rol}
                </p>
                <p className="proyecto-descripcion">{p.descripcion}</p>
                <div className="proyecto-tags">
                  {p.tags.map((tag) => (
                    <span key={tag} className="proyecto-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="proyecto-enlaces">
                  <a href={p.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                  <a href={p.demo} target="_blank" rel="noopener noreferrer">
                    Visitar
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
