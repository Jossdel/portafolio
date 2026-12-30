import { experiencia, formacion } from "../data.js";
import SectionHeader from "./SectionHeader.jsx";

export default function Experience() {
  return (
    <section className="seccion" id="experiencia" aria-labelledby="experiencia-titulo">
      <SectionHeader
        numero="03"
        etiqueta="Experiencia"
        titulo="Trayectoria"
        id="experiencia-titulo"
      />

      <div className="trayectoria">
        <div className="trayectoria-bloque">
          <p className="card-etiqueta trayectoria-titulo">Experiencia profesional</p>
          <ol className="linea-tiempo">
            {experiencia.map((e) => (
              <li key={e.id} className="hito" data-reveal>
                <div className="hito-lateral">
                  <span className="hito-periodo">{e.periodo}</span>
                </div>
                <div className="hito-marca" aria-hidden="true" />
                <div className="card hito-contenido">
                  <h3 className="hito-puesto">{e.puesto}</h3>
                  <p className="hito-empresa">{e.empresa}</p>
                  <ul className="hito-logros">
                    {e.logros.map((l, i) => (
                      <li key={i}>{l}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="trayectoria-bloque">
          <p className="card-etiqueta trayectoria-titulo">Formación</p>
          <ol className="linea-tiempo">
            {formacion.length > 0 ? (
              formacion.map((f) => (
                <li key={f.id} className="hito" data-reveal>
                  <div className="hito-lateral">
                    <span className="hito-periodo">{f.periodo}</span>
                  </div>
                  <div className="hito-marca" aria-hidden="true" />
                  <div className="card hito-contenido">
                    <h3 className="hito-puesto">{f.titulo}</h3>
                    <p className="hito-empresa">{f.institucion}</p>
                  </div>
                </li>
              ))
            ) : (
              <li className="hito" data-reveal>
                <div className="hito-lateral">
                  <span className="hito-periodo pendiente">Pendiente</span>
                </div>
                <div className="hito-marca hito-marca--vacia" aria-hidden="true" />
                <div className="card hito-contenido hito-contenido--pendiente">
                  <p className="pendiente">
                    Formación pendiente: agrégala en <code>formacion</code> dentro de{" "}
                    <code>src/data.js</code>.
                  </p>
                </div>
              </li>
            )}
          </ol>
        </div>
      </div>
    </section>
  );
}
