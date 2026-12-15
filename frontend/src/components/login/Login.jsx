
import { useEffect, useState } from 'react';
import {
  registrarUsuario,
  iniciarSesion,
  recuperarPassword
} from '../../services/authService';
import './Login.css';
import './Captcha.css';

const productos = [
  { id: 'labial', nombre: 'labial', imagen: '/images/captcha/labial.jpg' },
  { id: 'crema', nombre: 'crema', imagen: '/images/captcha/crema.jpg' },
  { id: 'perfume', nombre: 'perfume', imagen: '/images/captcha/perfume.jpg' },
  { id: 'sombras', nombre: 'sombras', imagen: '/images/captcha/sombras.jpg' },
  { id: 'esmalte', nombre: 'esmalte', imagen: '/images/captcha/esmalte.jpg' },
  { id: 'serum', nombre: 'serum', imagen: '/images/captcha/serum.jpg' }
];

function mezclarCartas(cartas) {
  const copia = [...cartas];

  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }

  return copia.map((carta, indice) => ({
    ...carta,
    cartaId: `${carta.id}-${indice}-${Math.random().toString(36).slice(2, 7)}`
  }));
}

function generarCaptcha() {
  const productosMezclados = mezclarCartas(productos).slice(0, 4);

  const parejas = productosMezclados.flatMap((producto) => [
    { ...producto },
    { ...producto }
  ]);
  return mezclarCartas(parejas);
}

export default function Login({ onCerrar, onLogin }) {
  const [modo, setModo] = useState('login');

  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [confirmarPassword, setConfirmarPassword] = useState('');

  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');

  // CAPTCHA visual: memorizar y encontrar las parejas
  const [captchaCartas, setCaptchaCartas] = useState(generarCaptcha);
  const [captchaMemorizando, setCaptchaMemorizando] = useState(true);
  const [captchaSeleccionadas, setCaptchaSeleccionadas] = useState([]);
  const [captchaParejas, setCaptchaParejas] = useState([]);
  const [captchaVerificado, setCaptchaVerificado] = useState(false);

  // Bloqueo por intentos fallidos
  const [intentosFallidos, setIntentosFallidos] = useState(0);
  const [bloqueado, setBloqueado] = useState(false);
  const [segundosRestantes, setSegundosRestantes] = useState(0);
  const [nivelBloqueo, setNivelBloqueo] = useState(0);
  

useEffect(() => {
  if (!bloqueado) return;

  const duraciones = [60, 120, 300, 600];
  const duracion = duraciones[
    Math.min(nivelBloqueo, duraciones.length - 1)
  ];

  setSegundosRestantes(duracion);
  console.log('Bloqueo activado:', bloqueado);
console.log('Duración asignada:', duracion);

  const intervalo = setInterval(() => {
    setSegundosRestantes((anterior) => {
      if (anterior <= 1) {
        clearInterval(intervalo);
        setBloqueado(false);
        setIntentosFallidos(0);
        setNivelBloqueo((nivel) => Math.min(nivel + 1, 3));
        setError('');
        return 0;
      }

      return anterior - 1;
    });
  }, 1000);

  return () => clearInterval(intervalo);
}, [bloqueado, nivelBloqueo]);

  useEffect(() => {
    if (modo !== 'login' || !captchaMemorizando || captchaVerificado) return;

    const temporizador = setTimeout(() => {
      setCaptchaMemorizando(false);
    }, 4500);

    return () => clearTimeout(temporizador);
  }, [modo, captchaMemorizando, captchaVerificado, captchaCartas]);

  function reiniciarCaptcha() {
    setCaptchaCartas(generarCaptcha());
    setCaptchaMemorizando(true);
    setCaptchaSeleccionadas([]);
    setCaptchaParejas([]);
    setCaptchaVerificado(false);
  }

  function seleccionarCarta(carta) {
    if (
      captchaMemorizando ||
      captchaVerificado ||
      captchaParejas.includes(carta.id) ||
      captchaSeleccionadas.includes(carta.cartaId) ||
      captchaSeleccionadas.length === 2
    ) {
      return;
    }

    if (captchaSeleccionadas.length === 0) {
      setCaptchaSeleccionadas([carta.cartaId]);
      return;
    }

    const primeraCarta = captchaCartas.find(
      (item) => item.cartaId === captchaSeleccionadas[0]
    );

    if (primeraCarta && primeraCarta.id === carta.id) {
      const parejasActualizadas = [...captchaParejas, carta.id];

      setCaptchaParejas(parejasActualizadas);
      setCaptchaSeleccionadas([]);

      if (parejasActualizadas.length === 4) {
        setCaptchaVerificado(true);
        setError('');
      }
    } else {
      const segundaSeleccion = [
        captchaSeleccionadas[0],
        carta.cartaId
      ];

      setCaptchaSeleccionadas(segundaSeleccion);

      setTimeout(() => {
        setCaptchaSeleccionadas((actuales) =>
          actuales.length === 2 &&
          actuales[0] === segundaSeleccion[0] &&
          actuales[1] === segundaSeleccion[1]
            ? []
            : actuales
        );
      }, 1000); // Ocultar las cartas después de 1 segundo
    }
  }

  // Evaluación de contraseña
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

  function cambiarModo(nuevoModo) {
    setModo(nuevoModo);
    setError('');
    setMensaje('');
    setPassword('');
    setConfirmarPassword('');
    setNombre('');
    reiniciarCaptcha();
  }
  // MANEJO DE ENVÍO DEL FORMULARIO
  async function manejarEnvio(e) {
    e.preventDefault();
    setError('');
    setMensaje('');

    if (!correo.trim()) {
      setError('Ingresa tu correo electrónico.');
      return;
    }
    // ES PARA RECUPERAR CONTRASEÑA
    if (modo === 'recuperar') {
      const correoBuscado = correo.trim().toLowerCase();

      if (!password || password.length < 8) {
        setError('Ingresa una nueva contraseña de al menos 8 caracteres.');
        return;
      }
      const nuevaEsFuerte =
        /[A-Z]/.test(password) &&
        /[a-z]/.test(password) &&
        /[0-9]/.test(password) &&
        /[^A-Za-z0-9]/.test(password);

      if (!nuevaEsFuerte) {
        setError('La nueva contraseña debe ser segura.');
        return;
      }

      try {
        const resultado = await recuperarPassword({
          correo: correoBuscado,
          nuevaPassword: password
        });

        setMensaje(resultado.mensaje);
        setPassword('');
        setModo('login');

        // Reiniciar intentos fallidos y desbloquear la cuenta
        setIntentosFallidos(0);
        setBloqueado(false);

        // Reiniciar CAPTCHA
        setCaptchaVerificado(false);
        reiniciarCaptcha();
      } catch (error) {
        setError(error.message || 'No se pudo actualizar la contraseña.');
      }

      return;
    }

    // REGISTRO DE USUARIO EN MYSQL
    if (modo === 'registro') {
      if (nombre.trim().length < 3) {
        setError('Ingresa tu nombre completo.');
        return;
      }

      if (password.length < 8) {
        setError('Tu contraseña debe tener al menos 8 caracteres.');
        return;
      }

      if (!esFuerte) {
        setError('Completa todos los requisitos de seguridad de tu contraseña.');
        return;
      }

      if (password !== confirmarPassword) {
        setError('Las contraseñas no coinciden.');
        return;
      }

      const correoNuevo = correo.trim().toLowerCase();

      try {
        await registrarUsuario({
          nombre: nombre.trim(),
          correo: correoNuevo,
          password: password
        });

        setMensaje('¡Cuenta creada correctamente! Ya puedes iniciar sesión. 💗');

        setModo('login');
        setPassword('');
        setConfirmarPassword('');
        setNombre('');
        setCorreo(correoNuevo);
        reiniciarCaptcha();
      } catch (error) {
        setError(error.message || 'No se pudo crear el usuario.');
      }

      return;
    }

    // INICIO DE SESIÓN
    if (bloqueado) {
      setError('Acceso bloqueado por superar los 3 intentos fallidos.');
      return;
    }

    // VERIFICAR CAPTCHA VISUAL
    if (!captchaVerificado) {
      setError('Completa el juego de parejas antes de ingresar.');
      return;
    }

    // BUSCAR USUARIO EN MYSQL
    try {
      const resultado = await iniciarSesion({
        correo: correo.trim().toLowerCase(),
        password: password
      });

      // GUARDAR TOKEN JWT
      localStorage.setItem('lume_token', resultado.access_token);
      setIntentosFallidos(0);

      onLogin?.({
        rol: resultado.usuario?.rol || 'cliente',
        nombre: resultado.usuario?.nombre,
        correo: resultado.usuario?.correo
      });

      return;
    } catch (error) {
      // SI LOS DATOS SON INCORRECTOS
      const nuevosIntentos = intentosFallidos + 1;
      setIntentosFallidos(nuevosIntentos);
      reiniciarCaptcha();

      if (nuevosIntentos >= 3) {
        setBloqueado(true);
        setError('Cuenta bloqueada: alcanzaste los 3 intentos fallidos.');
      } else {
        setError(
          `Correo o contraseña incorrectos. Intento ${nuevosIntentos} de 3.`
        );
      }
    }
  }

  // CIERRE DE manejarEnvio
  return (
    <div className="login-fondo">
      <div className="login-contenedor">
        <button
          type="button"
          className="login-cerrar"
          onClick={onCerrar}
        >
          ✕
        </button>

        <div className="login-logo">
          <h1>LUMÉ</h1>
          <span>C O S M E T I C S</span>
        </div>

        <p className="login-subtitulo">
          Belleza, cuidado y elegancia
        </p>

        <h2>
          {modo === 'login'
            ? 'Bienvenida 💗'
            : modo === 'registro'
              ? 'Crear una cuenta'
              : 'Recuperar contraseña'}
        </h2>

        <p className="login-descripcion">
          {modo === 'login'
            ? 'Ingresa a tu cuenta para continuar comprando.'
            : modo === 'registro'
              ? 'Regístrate para disfrutar de LUMÉ COSMETICS.'
              : 'No te preocupes, te ayudaremos a recuperar tu cuenta.'}
        </p>

        {modo !== 'recuperar' && (
          <div className="login-pestanas">
            <button
              type="button"
              className={modo === 'login' ? 'pestana-activa' : ''}
              onClick={() => cambiarModo('login')}
            >
              Iniciar sesión
            </button>

            <button
              type="button"
              className={modo === 'registro' ? 'pestana-activa' : ''}
              onClick={() => cambiarModo('registro')}
            >
              Registrarse
            </button>
          </div>
        )}

        <form onSubmit={manejarEnvio}>
          {modo === 'registro' && (
            <div className="login-campo">
              <label>Nombre completo</label>
              <input
                type="text"
                placeholder="Tu nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>
          )}

          <div className="login-campo">
            <label>Correo electrónico</label>
            <input
              type="email"
              placeholder="ejemplo@gmail.com"
              value={correo}
              onChange={(e) => {
                setCorreo(e.target.value);
                setMensaje('');
              }}
              required
            />
          </div>

          {(modo === 'login' || modo === 'registro' || modo === 'recuperar') && (
            <div className="login-campo">
              <label>Contraseña</label>

              <div className="login-password">
                <input
                  type={mostrarPassword ? 'text' : 'password'}
                  placeholder={
                    modo === 'recuperar'
                      ? 'Escribe tu nueva contraseña'
                      : 'Mínimo 8 caracteres'
                  }
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  onClick={() => setMostrarPassword(!mostrarPassword)}
                >
                  {mostrarPassword ? 'Ocultar' : 'Ver'}
                </button>
              </div>

              {(modo === 'registro' || modo === 'recuperar') && password.length > 0 && (
                <>
                  <p
                    style={{
                      fontSize: '12px',
                      textAlign: 'left',
                      marginTop: '8px',
                      color: colorNivel
                    }}
                  >
                    Seguridad de contraseña: <strong>{nivel}</strong>
                  </p>

                  <div className="requisitos-password">
                    <p>Tu contraseña debe contener:</p>

                    <span style={{ color: password.length >= 8 ? '#72A98A' : '#E57373' }}>
                      {password.length >= 8 ? '✓' : '○'} Mínimo 8 caracteres
                    </span>

                    <span style={{ color: tieneMayuscula ? '#72A98A' : '#E57373' }}>
                      {tieneMayuscula ? '✓' : '○'} Una letra mayúscula
                    </span>

                    <span style={{ color: tieneMinuscula ? '#72A98A' : '#E57373' }}>
                      {tieneMinuscula ? '✓' : '○'} Una letra minúscula
                    </span>

                    <span style={{ color: tieneNumero ? '#72A98A' : '#E57373' }}>
                      {tieneNumero ? '✓' : '○'} Un número
                    </span>

                    <span style={{ color: tieneEspecial ? '#72A98A' : '#E57373' }}>
                      {tieneEspecial ? '✓' : '○'} Un símbolo (!, @, #, $)
                    </span>
                  </div>
                </>
              )}
            </div>
          )}

          {modo === 'registro' && (
            <div className="login-campo">
              <label>Confirmar contraseña</label>

              <div className="login-password">
                <input
                  type={mostrarPassword ? 'text' : 'password'}
                  placeholder="Vuelve a escribir tu contraseña"
                  value={confirmarPassword}
                  onChange={(e) => setConfirmarPassword(e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          {modo === 'login' && (
            <>
              <div className="captcha-contenedor captcha-juego">
                <label>Verificación de seguridad</label>

                <div className="captcha-instruccion">
                  <strong>
                    {captchaVerificado
                      ? '¡Excelente! Encontraste todas las parejas.'
                      : captchaMemorizando
                        ? 'Memoriza los productos y sus posiciones.'
                        : 'Encuentra las 4 parejas de productos iguales.'}
                  </strong>

                  <span>
                    {captchaVerificado
                      ? 'Verificación completada.'
                      : captchaMemorizando
                        ? 'Tienes unos segundos para observar.'
                        : `Parejas encontradas: ${captchaParejas.length} de 4`}
                  </span>
                </div>

                <div className="captcha-grid">
                  {captchaCartas.map((carta) => {
                    const estaSeleccionada = captchaSeleccionadas.includes(carta.cartaId);
                    const estaEncontrada = captchaParejas.includes(carta.id);
                    const mostrarImagen =
                      captchaMemorizando || estaSeleccionada || estaEncontrada;

                    return (
                      <button
                        key={carta.cartaId}
                        type="button"
                        className={`captcha-carta ${
                          mostrarImagen ? 'captcha-carta-visible' : ''
                        } ${estaEncontrada ? 'captcha-carta-encontrada' : ''}`}
                        onClick={() => seleccionarCarta(carta)}
                        disabled={
                          bloqueado ||
                          captchaMemorizando ||
                          captchaVerificado ||
                          estaEncontrada ||
                          captchaSeleccionadas.length === 2
                        }
                        aria-label={
                          mostrarImagen ? carta.nombre : 'Tarjeta oculta'
                        }
                      >
                        {mostrarImagen ? (
                          <img src={carta.imagen} alt={carta.nombre} />
                        ) : (
                          <span className="captcha-reverso">L</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="captcha-acciones">
                  <span className="captcha-ayuda">
                    {captchaMemorizando
                      ? 'Observa con atención…'
                      : captchaVerificado
                        ? 'Ya puedes ingresar.'
                        : 'Toca dos tarjetas iguales.'}
                  </span>

                  <button
                    type="button"
                    className="captcha-reiniciar"
                    onClick={reiniciarCaptcha}
                    disabled={bloqueado}
                  >
                    ↻ Reiniciar
                  </button>
                </div>
              </div>

              <p className="login-intentos">
                Intentos fallidos: {intentosFallidos} de 3
              </p>

              <button
                type="button"
                className="login-recuperar"
                onClick={() => cambiarModo('recuperar')}
              >
                ¿Olvidaste tu contraseña?
              </button>
            </>
          )}

          {modo === 'recuperar' && (
            <p className="login-ayuda">
              Escribe el correo electrónico que utilizaste al crear tu cuenta.
            </p>
          )}

          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}
          {bloqueado && (
  <p className="mensaje-bloqueo">
    Acceso bloqueado. Intenta nuevamente en{' '}
    {String(Math.floor(segundosRestantes / 60)).padStart(2, '0')}:
    {String(segundosRestantes % 60).padStart(2, '0')}
  </p>
)}

          {mensaje && (
            <p className="login-mensaje" role="status">
              {mensaje}
            </p>
          )}

          <button
            type="submit"
            className="login-boton"
            disabled={modo === 'login' && bloqueado}
          >
            {bloqueado && modo === 'login'
              ? 'CUENTA BLOQUEADA'
              : modo === 'login'
                ? 'INGRESAR'
                : modo === 'registro'
                  ? 'CREAR CUENTA'
                  : 'ENVIAR INSTRUCCIONES'}
          </button>

          {modo === 'recuperar' && (
            <button
              type="button"
              className="login-volver"
              onClick={() => cambiarModo('login')}
            >
              ← Volver a iniciar sesión
            </button>
          )}
        </form>

        <p className="login-pie">
          Gracias por elegir LUMÉ COSMETICS
        </p>
      </div>
    </div>
  );
}
