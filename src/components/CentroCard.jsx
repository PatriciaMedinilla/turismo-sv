export default function CentroCard({ centro, seleccionado, onSeleccionar }) {
  return (
    <article className={`centro-card ${seleccionado ? 'selected' : ''}`}>
      <div className="centro-media">
        <img src={`${centro.imagen_url}?auto=format&fit=crop&w=600&q=70`} alt={centro.nombre} loading="lazy" />
        <div className="stamp">{centro.categoria}</div>
      </div>
      <div className="centro-body">
        <span className="centro-meta">{centro.departamento}</span>
        <h3>{centro.nombre}</h3>
        <p className="centro-desc">{centro.descripcion}</p>
        <div className="centro-footer">
          <span className="precio">
            {Number(centro.precio_entrada) === 0 ? 'Entrada libre' : `$${Number(centro.precio_entrada).toFixed(2)}`}
          </span>
          <button
            type="button"
            className="btn-mini"
            onClick={() => onSeleccionar(centro)}
          >
            {seleccionado ? 'Seleccionado ✓' : 'Elegir para reservar'}
          </button>
        </div>
      </div>
    </article>
  );
}
