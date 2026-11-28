import FotoProducto from './FotoProducto'

// Una fila de la lista "Tus productos".
function ItemProducto({ producto, alPublicar }) {
  return (
    <li className="producto-item">
      <div className="producto-datos">
        <div className="miniatura">
          <FotoProducto nombre={producto.nombre} foto={producto.foto} />
        </div>
        <div>
          <h3>{producto.nombre}</h3>
          <p>{producto.descripcion}</p>
        </div>
      </div>
      {producto.publicado ? (
        <span className="insignia">Publicado</span>
      ) : (
        <button
          type="button"
          className="boton"
          onClick={() => alPublicar(producto.id)}
          aria-label={`Publicar ${producto.nombre}`}
        >
          Publicar
        </button>
      )}
    </li>
  )
}

export default ItemProducto