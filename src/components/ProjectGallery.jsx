import { proyectos } from '../data.js'

export default function ProjectGallery() {
  return (
    <section className="galeria" id="proyectos" aria-labelledby="proyectos-titulo">
      <h2 className="seccion-titulo" id="proyectos-titulo">Proyectos</h2>
      <div className="galeria-grid">
        {proyectos.map((p) => (
          <article key={p.id} className={`proyecto proyecto--${p.tamano}`}>
            <div className="proyecto-imagen" style={{ background: p.tono }}>
              <span className="proyecto-imagen-nota">Reemplaza con tu screenshot</span>
            </div>
            <div className="proyecto-info">
              <span className="proyecto-numero">Plate {p.numero}</span>
              <h3 className="proyecto-titulo">{p.titulo}</h3>
              <p className="proyecto-meta">{p.anio} · {p.rol}</p>
              <p className="proyecto-descripcion">{p.descripcion}</p>
              <div className="proyecto-tags">
                {p.tags.map((tag) => (
                  <span key={tag} className="proyecto-tag">{tag}</span>
                ))}
              </div>
              <div className="proyecto-enlaces">
                <a href={p.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href={p.demo} target="_blank" rel="noopener noreferrer">Visitar</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
