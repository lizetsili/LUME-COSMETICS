
import { useState } from 'react';
import './Carrito.css';

export default function Carrito({
  carrito,
  eliminarDelCarrito,
  aumentarCantidad,
  disminuirCantidad,
  vaciarCarrito,
  comprar,
  carritoAbierto,
  setCarritoAbierto,
}) {
  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false);

  if (!carritoAbierto) return null;

  const totalProductos = carrito.reduce(
    (total, producto) => total + Number(producto.cantidad || 0),
    0
  );

  const totalCompra = carrito.reduce(
    (total, producto) =>
      total +
      Number(producto.precio || 0) * Number(producto.cantidad || 0),
    0
  );

  const cerrarCarrito = () => {
    setMostrarConfirmacion(false);
    setCarritoAbierto(false);
  };

  const continuarCompra = () => {
    setMostrarConfirmacion(false);
    setCarritoAbierto(false);
    comprar();
  };

  return (
    <div
      className="carrito-fondo"
      onClick={cerrarCarrito}
    >
      <aside
        className="carrito-mensaje"
        onClick={(e) => e.stopPropagation()}
        onMouseLeave={cerrarCarrito}
      >
        <div className="carrito-encabezado">
          <h3>🛍️ Mi carrito</h3>

          <button
            type="button"
            className="carrito-x"
            onClick={cerrarCarrito}
          >
            ×
          </button>
        </div>

        {carrito.length === 0 ? (
          <p className="carrito-vacio">
            Tu carrito está vacío 💗
          </p>
        ) : (
          <>
            <div className="carrito-lista">
              {carrito.map((producto) => (
                <div className="producto-carrito" key={producto.id}>
                  <div className="producto-carrito-info">
                    <strong>{producto.nombre}</strong>

                    <p>
                      Bs. {Number(producto.precio || 0).toFixed(2)} ×{' '}
                      {Number(producto.cantidad || 0)}
                    </p>

                    <strong>
                      Subtotal: Bs.{' '}
                      {(
                        Number(producto.precio || 0) *
                        Number(producto.cantidad || 0)
                      ).toFixed(2)}
                    </strong>

                    <div className="cantidad-carrito">
                      <button
                        type="button"
                        onClick={() => disminuirCantidad(producto.id)}
                      >
                        −
                      </button>

                      <span>{producto.cantidad}</span>

                      <button
                        type="button"
                        onClick={() => aumentarCantidad(producto.id)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="eliminar-producto"
                    onClick={() => eliminarDelCarrito(producto.id)}
                    aria-label={`Eliminar ${producto.nombre}`}
                  >
                    ❌
                  </button>
                </div>
              ))}
            </div>

            <div className="resumen-carrito">
              <p>
                Total de productos: <strong>{totalProductos}</strong>
              </p>

              <h3>Total a pagar: Bs. {totalCompra.toFixed(2)}</h3>
            </div>

            <button
              type="button"
              className="vaciar-carrito"
              onClick={vaciarCarrito}
            >
              🗑️ Vaciar carrito
            </button>

            <button
              type="button"
              className="comprar-carrito"
              onClick={() => setMostrarConfirmacion(true)}
            >
              💳 Comprar
            </button>
          </>
        )}

        <button
          type="button"
          className="cerrar-carrito"
          onClick={cerrarCarrito}
        >
          Seguir comprando
        </button>

        {mostrarConfirmacion && carrito.length > 0 && (
          <div className="confirmacion-compra">
            <p>¿Deseas continuar con la compra? 💗</p>

            <button type="button" onClick={continuarCompra}>
              Continuar
            </button>

            <button
              type="button"
              onClick={() => setMostrarConfirmacion(false)}
            >
              Cancelar
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
