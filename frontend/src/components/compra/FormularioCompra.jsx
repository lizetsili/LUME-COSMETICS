import { useState } from 'react';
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
  const [comprobante, setComprobante] = useState(null);
  const [vistaPrevia, setVistaPrevia] = useState('');
  const [mostrarQR, setMostrarQR] = useState(false);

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

          {pago === 'QR' && (
  <div className="seccion-comprobante">

    <h3>Pago mediante QR 💗</h3>

    <p>
      Total a pagar: Bs. {Number(totalCompra).toFixed(2)}
    </p>

    <button
      type="button"
      className="boton-generar-qr"
      onClick={() => setMostrarQR(true)}
    >
      Generar QR
    </button>

    {mostrarQR && (
  <div className="contenedor-qr">
    <p>Escanea el siguiente código QR para pagar.</p>

    <div className="contenedor-imagen-qr">
      <img
        src="/images/qr-bcp.webp"
        alt="Código QR de pago de LUMÉ COSMETICS"
        className="imagen-qr-bcp"
      />
    </div>

    <strong>
      Importe: Bs. {Number(totalCompra).toFixed(2)}
    </strong>

    <p>Realiza el pago y sube tu comprobante.</p>
  </div>
)}
    <h3>Comprobante de pago 💗</h3>

    <p>
      Total a pagar: Bs. {Number(totalCompra).toFixed(2)}
    </p>

    <label>Sube tu comprobante:</label>

    <input
  type="file"
  accept="image/*"
  required={pago === 'QR'}
  onChange={(e) => {
    const archivo = e.target.files[0];

    if (archivo) {
      if (!archivo.type.startsWith('image/')) {
        alert('Selecciona una imagen válida.');
        return;
      }

      setComprobante(archivo);
      setVistaPrevia(URL.createObjectURL(archivo));
    }
  }}
/>
    {vistaPrevia && (
      <img
        src={vistaPrevia}
        alt="Vista previa del comprobante"
        className="vista-comprobante"
      />
    )}
  </div>
)}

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
