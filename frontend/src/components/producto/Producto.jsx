
import { useState } from 'react';
import './Producto.css';

function Producto({
  productos,
  categoria,
  setCategoria,
  busqueda,
  setBusqueda,
  agregarAlCarrito,
}) {
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const obtenerImagen = (imagen) => {
  if (!imagen) return '';

  if (imagen.startsWith('http')) return imagen;

  return `https://lume-cosmetics-backend.onrender.com${imagen.startsWith('/') ? '' : '/'}${imagen}`;
};

  const productosFiltrados = productos.filter(
    (producto) =>
      producto.activo &&
      (categoria === 'Todos' || producto.categoria === categoria) &&
      `${producto.nombre} ${producto.descripcion}`
        .toLowerCase()
        .includes(busqueda.toLowerCase())
  );

  const productoDetalle = productos.find(
    (producto) => producto.id === productoSeleccionado
  );

  function agregarProducto(producto) {
    if (typeof agregarAlCarrito !== 'function') {
      alert('No se pudo conectar con la función del carrito.');
      return;
    }

    agregarAlCarrito(producto);
  }

  return (
    <section id="productos" className="productos">
      <p className="pequeno">NUESTROS PRODUCTOS</p>
      <h2>Productos destacados</h2>

      <div className="buscador">
        <input
          type="text"
          placeholder="🔎 Buscar producto..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      <div className="categorias">
        {['Todos', 'Labios', 'Rostro', 'Ojos', 'Uñas', 'Fragancias'].map(
          (cat) => (
            <button
              key={cat}
              className={categoria === cat ? 'categoria-activa' : ''}
              onClick={() => setCategoria(cat)}
            >
              {cat === 'Labios' && '💄 '}
              {cat === 'Rostro' && '✨ '}
              {cat === 'Ojos' && '👁️ '}
              {cat === 'Uñas' && '💅 '}
              {cat === 'Fragancias' && '🌸 '}
              {cat}
            </button>
          )
        )}
      </div>

      <div className="productos-grid">
        {productosFiltrados.length === 0 ? (
          <p>No se encontraron productos. 💗</p>
        ) : (
          productosFiltrados.map((producto) => (
            <div className="producto" key={producto.id}>
             <img src={obtenerImagen(producto.imagen)} alt={producto.nombre} />

              <h3>{producto.nombre}</h3>
              <p>{producto.descripcion}</p>
              <strong>Bs. {producto.precio}</strong>

              <button
                type="button"
                onClick={() => agregarProducto(producto)}
              >
                Agregar al carrito
              </button>

              <button
                type="button"
                className="btn-ver"
                onClick={() => setProductoSeleccionado(producto.id)}
              >
                Ver producto
              </button>
            </div>
          ))
        )}
      </div>

      {productoDetalle && productoDetalle.activo && (
        <div className="detalle">
          <div className="detalle-contenido">
            <button
              type="button"
              className="cerrar"
              onClick={() => setProductoSeleccionado(null)}
            >
              ✕
            </button>

            <img
              className="detalle-imagen"
              src={obtenerImagen(productoDetalle.imagen)}
              alt={productoDetalle.nombre}
            />

            <h2>{productoDetalle.nombre}</h2>
            <p>{productoDetalle.descripcion}</p>

            <strong className="detalle-precio">
              Bs. {productoDetalle.precio}
            </strong>

            <button
              type="button"
              className="detalle-carrito"
              onClick={() => agregarProducto(productoDetalle)}
            >
              🛍️ Agregar al carrito
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Producto;
