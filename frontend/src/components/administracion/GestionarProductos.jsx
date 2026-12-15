
import { useState } from 'react';
import './GestionarProductos.css';

function GestionarProductos({
  productos,
  nombreProducto,
  setNombreProducto,
  descripcionProducto,
  setDescripcionProducto,
  precioProducto,
  setPrecioProducto,
  categoriaProducto,
  setCategoriaProducto,
  productoEditando,
  registrarProducto,
  editarProducto,
  desactivarProducto,
  reactivarProducto,
  eliminarProductoDefinitivamente,
  cancelarEdicion,
  stockProducto,
  setStockProducto,
}) {
  // Imagen para registrar productos
  const [archivoImagen, setArchivoImagen] = useState(null);
  const [vistaPrevia, setVistaPrevia] = useState('');

  // Imagen para editar productos
  const [archivoImagenEdicion, setArchivoImagenEdicion] = useState(null);
  const [vistaPreviaEdicion, setVistaPreviaEdicion] = useState('');
  const [imagenActualEdicion, setImagenActualEdicion] = useState('');

  // Seleccionar imagen para registro
  const seleccionarImagen = (e) => {
    const archivo = e.target.files[0];

    if (archivo) {
      setArchivoImagen(archivo);
      setVistaPrevia(URL.createObjectURL(archivo));
    }
  };

  // Seleccionar imagen para edición
  const seleccionarImagenEdicion = (e) => {
    const mostrarImagenActual = (imagen) => {
  setImagenActualEdicion(imagen || '');
  setArchivoImagenEdicion(null);
  setVistaPreviaEdicion('');
};
    const archivo = e.target.files[0];

    if (archivo) {
      setArchivoImagenEdicion(archivo);
      setVistaPreviaEdicion(URL.createObjectURL(archivo));
    }
  };

  // Limpiar imagen de registro
  const limpiarImagen = () => {
    setArchivoImagen(null);
    setVistaPrevia('');
  };

  // Limpiar imagen de edición
  const limpiarImagenEdicion = () => {
  setArchivoImagenEdicion(null);
  setVistaPreviaEdicion('');
  setImagenActualEdicion('');
};

  // Productos activos y desactivados
  const productosActivos = productos.filter(
    (producto) => producto.activo
  );

  const productosDesactivados = productos.filter(
    (producto) => !producto.activo
  );

  return (
    <div className="gestionar-productos">
      <h2>Administrar productos 💗</h2>

      {productoEditando === null ? (
        // FORMULARIO PARA REGISTRAR
        <div className="formulario-admin">

          <input
            type="text"
            placeholder="Nombre del producto"
            value={nombreProducto}
            onChange={(e) => setNombreProducto(e.target.value)}
          />

          <input
            type="text"
            placeholder="Descripción"
            value={descripcionProducto}
            onChange={(e) => setDescripcionProducto(e.target.value)}
          />

          <input
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Precio en Bs"
            value={precioProducto}
            onChange={(e) => setPrecioProducto(e.target.value)}
          />

          <input
            type="number"
            min="0"
            step="1"
            placeholder="Cantidad en stock"
            value={stockProducto}
            onChange={(e) => setStockProducto(e.target.value)}
          />

          <select
            value={categoriaProducto}
            onChange={(e) => setCategoriaProducto(e.target.value)}
          >
            <option value="Labios">Labios</option>
            <option value="Rostro">Rostro</option>
            <option value="Ojos">Ojos</option>
            <option value="Uñas">Uñas</option>
            <option value="Fragancias">Fragancias</option>
          </select>

          <div className="campo-imagen">
            <label>Fotografía del producto:</label>

            <input
              type="file"
              accept="image/*"
              onChange={seleccionarImagen}
            />

            {vistaPrevia && (
              <img
                src={vistaPrevia}
                alt="Vista previa del producto"
                className="vista-previa-imagen"
              />
            )}
          </div>

          <button
            type="button"
            onClick={async () => {
              const guardado = await registrarProducto(archivoImagen);

              if (guardado) {
                limpiarImagen();
              }
            }}
          >
            ➕ Registrar producto
          </button>
        </div>
      ) : (
        // FORMULARIO PARA EDITAR
        <div className="modal-edicion-fondo">
          <div className="modal-edicion">
            <h2>Editar producto ✨</h2>
            <p>Modifica los datos de tu producto.</p>

            <div className="formulario-admin">

              <input
                type="text"
                placeholder="Nombre del producto"
                value={nombreProducto}
                onChange={(e) => setNombreProducto(e.target.value)}
              />

              <input
                type="text"
                placeholder="Descripción"
                value={descripcionProducto}
                onChange={(e) => setDescripcionProducto(e.target.value)}
              />

              <input
                type="number"
                min="0.01"
                step="0.01"
                placeholder="Precio en Bs"
                value={precioProducto}
                onChange={(e) => setPrecioProducto(e.target.value)}
              />

              <select
                value={categoriaProducto}
                onChange={(e) => setCategoriaProducto(e.target.value)}
              >
                <option value="Labios">Labios</option>
                <option value="Rostro">Rostro</option>
                <option value="Ojos">Ojos</option>
                <option value="Uñas">Uñas</option>
                <option value="Fragancias">Fragancias</option>
              </select>

              <div className="campo-imagen">
                <label>Cambiar fotografía del producto:</label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={seleccionarImagenEdicion}
                />

                {vistaPreviaEdicion ? (
  <img
    src={vistaPreviaEdicion}
    alt="Nueva fotografía"
    className="vista-previa-imagen"
  />
) : imagenActualEdicion ? (
  <img
    src={imagenActualEdicion}
    alt="Fotografía actual del producto"
    className="vista-previa-imagen"
  />
) : null}
              </div>

              <button
                type="button"
                onClick={async () => {
                  const guardado = await registrarProducto(
                    archivoImagenEdicion
                  );

                  if (guardado) {
                    limpiarImagenEdicion();
                  }
                }}
              >
                💾 Guardar cambios
              </button>

              <button
                type="button"
                onClick={() => {
                  limpiarImagenEdicion();
                  cancelarEdicion();
                }}
              >
                ✖️ Cancelar
              </button>

            </div>
          </div>
        </div>
      )}

      <h3>Productos registrados</h3>

      {productosActivos.map((producto) => (
        <div className="admin-producto-fila" key={producto.id}>
          <div className="admin-producto-info">
            <strong>{producto.nombre}</strong>
            <span>{producto.categoria}</span>
            <span>Bs. {producto.precio}</span>
          </div>

          <div className="admin-producto-acciones">
            <button
  type="button"
  onClick={() => {
    editarProducto(producto);
  }}
>
  ✏️ Editar
</button>

            <button
              type="button"
              onClick={() => desactivarProducto(producto.id)}
            >
              ⏸️ Desactivar
            </button>
          </div>
        </div>
      ))}

      <h3>Productos desactivados</h3>

      {productosDesactivados.length === 0 ? (
        <p>No hay productos desactivados.</p>
      ) : (
        productosDesactivados.map((producto) => (
          <div className="admin-producto-fila" key={producto.id}>
            <div className="admin-producto-info">
              <strong>{producto.nombre}</strong>
              <span>{producto.categoria}</span>
              <span>Bs. {producto.precio}</span>
            </div>

            <div className="admin-producto-acciones">
              <button
                type="button"
                onClick={() => reactivarProducto(producto.id)}
              >
                ♻️ Reactivar
              </button>

              <button
                type="button"
                onClick={() =>
                  eliminarProductoDefinitivamente(producto.id)
                }
              >
                🗑️ Eliminar
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default GestionarProductos;
