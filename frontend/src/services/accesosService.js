
const API_URL = 'http://localhost:3000/accesos';

// REGISTRAR INGRESO O SALIDA
export async function registrarAcceso(datos) {
  const respuesta = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(datos),
  });

  if (!respuesta.ok) {
    throw new Error('No se pudo registrar el acceso.');
  }

  return await respuesta.json();
}

// OBTENER HISTORIAL
export async function obtenerAccesos() {
  const respuesta = await fetch(API_URL);

  if (!respuesta.ok) {
    throw new Error('No se pudo obtener el historial.');
  }

  return await respuesta.json();
}

// LIMPIAR HISTORIAL
export async function limpiarAccesos() {
  const respuesta = await fetch(API_URL, {
    method: 'DELETE',
  });

  if (!respuesta.ok) {
    throw new Error('No se pudo limpiar el historial.');
  }

  return await respuesta.json();
}
