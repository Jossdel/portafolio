// Encabezado editorial común: índice + etiqueta a la izquierda, titular grande a la derecha.
export default function SectionHeader({ numero, etiqueta, titulo, id, children }) {
  return (
    <div className="seccion-cabecera" data-reveal>
      <p className="seccion-etiqueta">
        <span className="seccion-numero">{numero}</span>
        <span className="seccion-linea" aria-hidden="true" />
        {etiqueta}
      </p>
      <div className="seccion-titular">
        <h2 id={id}>{titulo}</h2>
        {children && <div className="seccion-nota">{children}</div>}
      </div>
    </div>
  );
}
