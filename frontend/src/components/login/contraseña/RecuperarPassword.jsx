
import { useState } from 'react';
import { solicitarRestablecimiento } from '../../../services/authService';

export default function RecuperarPassword({
  correoInicial = '',
  onVolver,
  onExito,
}) {
  const [correo, setCorreo] = useState(correoInicial);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [cargando, setCargando] = useState(false);

  async function manejarEnvio(e) {
    e.preventDefault();

    setError('');
    setMensaje('');

    const correoBuscado = correo.trim().toLowerCase();

    if (!correoBuscado) {
      setError('Ingresa tu correo electrónico.');
      return;
    }

    try {
      setCargando(true);

      const resultado = await solicitarRestablecimiento(
        correoBuscado
      );

      setMensaje(resultado.mensaje);

      if (onExito) {
        onExito(correoBuscado, resultado.mensaje);
      }
    } catch (error) {
      setError(
        error.message || 'No se pudo enviar el correo.'
      );
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="recuperar-contenido">
      <p className="login-ayuda">
        Ingresa el correo electrónico de tu cuenta.
        Te enviaremos un enlace para crear una nueva contraseña.
      </p>

      <form onSubmit={manejarEnvio}>
        <div className="login-campo">
          <label>Correo electrónico</label>

          <input
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            placeholder="Ingresa tu correo"
            required
          />
        </div>

        {error && (
          <p className="login-error">{error}</p>
        )}

        {mensaje && (
          <p className="login-mensaje">{mensaje}</p>
        )}

        <button
          type="submit"
          className="login-boton"
          disabled={cargando}
        >
          {cargando ? 'ENVIANDO...' : 'ENVIAR ENLACE'}
        </button>
      </form>

      <button
        type="button"
        className="login-volver"
        onClick={onVolver}
      >
        Volver al inicio de sesión
      </button>
    </div>
  );
}
