import { experiencia } from '../data.js'

export default function Experience() {
  return (
    <section className="experiencia" id="experiencia" aria-labelledby="experiencia-titulo">
      <h2 className="seccion-titulo" id="experiencia-titulo">Experiencia</h2>
      <ol className="experiencia-linea">
        {experiencia.map((e) => (
          <li key={e.id} className="experiencia-item">
            <span className="experiencia-punto" aria-hidden="true"></span>
            <div className="experiencia-contenido">
              <div className="experiencia-encabezado">
                <h3 className="experiencia-puesto">{e.puesto}</h3>
                <span className="experiencia-periodo">{e.periodo}</span>
              </div>
              <p className="experiencia-empresa">{e.empresa}</p>
              <ul className="experiencia-logros">
                {e.logros.map((logro, i) => (
                  <li key={i}>{logro}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
