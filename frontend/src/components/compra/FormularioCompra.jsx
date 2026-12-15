
import './FormularioCompra.css';

export default function FormularioCompra({
  nombre,
  setNombre,
  correo,
  setCorreo,
  telefono,
  setTelefono,
  direccion,
  setDireccion,
  pago,
  setPago,
  carrito,
  totalCompra,
  confirmarCompra,
  cancelarCompra,
}) {
  return (
    <div className="modal-compra">
      <div className="contenido-modal-compra">
        <h2>Finalizar compra 💗</h2>
        <p>Completa tus datos para continuar.</p>

        <div className="resumen-pedido">
          <h3>Resumen del pedido</h3>

          {carrito.map((producto) => (
            <div className="resumen-producto" key={producto.id}>
              <span>
                {producto.nombre} × {producto.cantidad}
              </span>
              <strong>
                Bs. {(Number(producto.precio) * Number(producto.cantidad)).toFixed(2)}
              </strong>
            </div>
          ))}

          <hr />

          <div className="resumen-linea">
            <span>Subtotal</span>
            <strong>Bs. {Number(totalCompra).toFixed(2)}</strong>
          </div>

          <div className="resumen-linea">
            <span>Envío</span>
            <span>A coordinar</span>
          </div>

          <hr />

          <div className="resumen-total">
            <strong>Total a pagar</strong>
            <strong>Bs. {Number(totalCompra).toFixed(2)}</strong>
          </div>

          <p className="mensaje-pedido">
            El pedido se confirmará con el equipo de LUMÉ.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            confirmarCompra();
          }}
        >
          <label>Nombre completo</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Tu nombre completo"
            required
            minLength={3}
          />

          <label>Correo electrónico</label>
          <input
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            placeholder="ejemplo@correo.com"
            required
          />

          <label>Teléfono</label>
          <input
            type="tel"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            placeholder="Tu número de teléfono"
            required
            minLength={7}
          />

          <label>Dirección de entrega</label>
          <input
            type="text"
            value={direccion}
            onChange={(e) => setDireccion(e.target.value)}
            placeholder="Tu dirección"
            required
            minLength={5}
          />

          <label>Método de pago</label>
          <select
            value={pago}
            onChange={(e) => setPago(e.target.value)}
            required
          >
            <option value="">Selecciona un método</option>
            <option value="Tarjeta">Tarjeta</option>
            <option value="QR">Pago por QR</option>
            <option value="Efectivo">Efectivo</option>
          </select>

          <button type="submit" className="comprar-carrito">
            Confirmar pedido
          </button>

          <button
            type="button"
            className="cerrar-carrito"
            onClick={cancelarCompra}
          >
            Cancelar
          </button>
        </form>
      </div>
    </div>
  );
}
