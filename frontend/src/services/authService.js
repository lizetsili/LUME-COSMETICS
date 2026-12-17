
const API_URL = 'https://lume-cosmetics-backend.onrender.com/usuarios';

// REGISTRAR USUARIO
export async function registrarUsuario(datos) {
  const respuesta = await fetch(`${API_URL}/registro`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(datos),
  });

  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(
      resultado.message || 'No se pudo registrar el usuario.'
    );
  }

  return resultado;
}

// INICIAR SESIÓN
export async function iniciarSesion(datos) {
  const respuesta = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(datos),
  });

  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(
      resultado.message || 'Correo o contraseña incorrectos.'
    );
  }

  return resultado;
}

// SOLICITAR ENLACE DE RECUPERACIÓN
export async function solicitarRestablecimiento(correo) {
  const respuesta = await fetch(
    `${API_URL}/solicitar-restablecimiento`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ correo }),
    }
  );

  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(
      resultado.message || 'No se pudo enviar el correo.'
    );
  }

  return resultado;
}

// RESTABLECER CONTRASEÑA CON EL ENLACE
export async function restablecerPassword(datos) {
  const respuesta = await fetch(
    `${API_URL}/restablecer-password`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        token: datos.token,
        nuevaPassword: datos.nuevaPassword,
      }),
    }
  );

  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(
      resultado.message || 'No se pudo actualizar la contraseña.'
    );
  }

  return resultado;
}
