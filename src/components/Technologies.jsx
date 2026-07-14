import { tecnologias } from '../data.js'

export default function Technologies() {
  return (
    <section className="tecnologias" id="tecnologias" aria-labelledby="tecnologias-titulo">
      <h2 className="seccion-titulo" id="tecnologias-titulo">Tecnologías</h2>
      <ul className="tecnologias-grid">
        {tecnologias.map((t) => (
          <li key={t.nombre} className="tecnologia">
            <img src={t.icono} alt="" width="32" height="32" loading="lazy" />
            <span>{t.nombre}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
