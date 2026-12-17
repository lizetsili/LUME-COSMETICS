
import { useState } from 'react';
import { restablecerPassword } from '../../../services/authService';

export default function RestablecerPassword({ onVolver }) {
  const parametros = new URLSearchParams(window.location.search);
  const token = parametros.get('token');

  const [password, setPassword] = useState('');
  const [confirmarPassword, setConfirmarPassword] = useState('');
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [cargando, setCargando] = useState(false);
  const [completado, setCompletado] = useState(false);

  // VALIDACIONES DE CONTRASEÑA
  const tieneMayuscula = /[A-Z]/.test(password);
  const tieneMinuscula = /[a-z]/.test(password);
  const tieneNumero = /[0-9]/.test(password);
  const tieneEspecial = /[^A-Za-z0-9]/.test(password);

  const esFuerte =
    password.length >= 8 &&
    tieneMayuscula &&
    tieneMinuscula &&
    tieneNumero &&
    tieneEspecial;

  const nivel =
    password.length === 0
      ? ''
      : password.length < 8
        ? 'Débil'
        : esFuerte
          ? 'Fuerte'
          : 'Medio';

  const colorNivel =
    nivel === 'Débil'
      ? '#E57373'
      : nivel === 'Medio'
        ? '#E9A36F'
        : '#72A98A';

  // GUARDAR NUEVA CONTRASEÑA
  async function manejarEnvio(e) {
    e.preventDefault();

    setError('');
    setMensaje('');

    if (!token) {
      setError('El enlace no es válido. Solicita uno nuevo.');
      return;
    }

    if (!esFuerte) {
      setError(
        'La contraseña debe incluir mayúsculas, minúsculas, números y caracteres especiales.'
      );
      return;
    }

    if (password !== confirmarPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    try {
      setCargando(true);

      const resultado = await restablecerPassword({
        token,
        nuevaPassword: password,
      });

      setMensaje(resultado.mensaje);
      setCompletado(true);
      setPassword('');
      setConfirmarPassword('');
    } catch (error) {
      setError(
        error.message || 'No se pudo restablecer la contraseña.'
      );
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="recuperar-contenido">
      <h2>Crear nueva contraseña 💗</h2>

      {!completado ? (
        <>
          <p className="login-ayuda">
            Ingresa tu nueva contraseña para recuperar el acceso
            a tu cuenta de LUMÉ COSMETICS.
          </p>

          <form onSubmit={manejarEnvio}>
            <div className="login-campo">
              <label>Nueva contraseña</label>

              <div className="login-password">
                <input
                  type={mostrarPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Crea una nueva contraseña"
                  required
                />

                <button
                  type="button"
                  onClick={() => setMostrarPassword(!mostrarPassword)}
                >
                  {mostrarPassword ? 'Ocultar' : 'Mostrar'}
                </button>
              </div>
            </div>

            {password.length > 0 && (
              <div className="requisitos-password">
                <p style={{ color: colorNivel }}>
                  Seguridad: {nivel}
                </p>
                <p>{password.length >= 8 ? '✓' : '○'} Mínimo 8 caracteres</p>
                <p>{tieneMayuscula ? '✓' : '○'} Una mayúscula</p>
                <p>{tieneMinuscula ? '✓' : '○'} Una minúscula</p>
                <p>{tieneNumero ? '✓' : '○'} Un número</p>
                <p>{tieneEspecial ? '✓' : '○'} Un carácter especial</p>
              </div>
            )}

            <div className="login-campo">
              <label>Confirmar contraseña</label>

              <input
                type="password"
                value={confirmarPassword}
                onChange={(e) => setConfirmarPassword(e.target.value)}
                placeholder="Repite tu nueva contraseña"
                required
              />
            </div>

            {error && (
              <p className="login-error">{error}</p>
            )}

            <button
              type="submit"
              className="login-boton"
              disabled={cargando}
            >
              {cargando ? 'GUARDANDO...' : 'RESTABLECER CONTRASEÑA'}
            </button>
          </form>
        </>
      ) : (
        <>
          <p className="login-mensaje">{mensaje}</p>

          <p className="login-ayuda">
            Ya puedes iniciar sesión con tu nueva contraseña.
          </p>
        </>
      )}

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
