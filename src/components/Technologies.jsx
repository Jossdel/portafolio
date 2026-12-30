import { tecnologias } from "../data.js";

// Stack agrupado por categoría (se usa dentro de "Sobre mí").
export default function Technologies() {
  const grupos = tecnologias.reduce((acc, t) => {
    const cat = t.categoria || "Otras";
    (acc[cat] ||= []).push(t);
    return acc;
  }, {});

  return (
    <div className="stack">
      {Object.entries(grupos).map(([categoria, items]) => (
        <div key={categoria} className="stack-grupo">
          <h4 className="stack-categoria">{categoria}</h4>
          <ul className="stack-lista">
            {items.map((t) => (
              <li key={t.nombre} className="stack-item">
                <img src={t.icono} alt="" width="16" height="16" loading="lazy" />
                {t.nombre}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
