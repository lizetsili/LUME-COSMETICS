
const API_URL = 'https://lume-cosmetics-backend.onrender.com/productos';

// Obtener productos activos
export async function obtenerProductos() {
  const respuesta = await fetch(API_URL);

  if (!respuesta.ok) {
    throw new Error('No se pudieron obtener los productos.');
  }

  return await respuesta.json();
}

// Obtener productos desactivados
export async function obtenerProductosDesactivados() {
  const respuesta = await fetch(`${API_URL}/desactivados`);

  if (!respuesta.ok) {
    throw new Error('No se pudieron obtener los productos desactivados.');
  }

  return await respuesta.json();
}

// Registrar o crear un nuevo  producto con imagen
export async function crearProducto(datos, archivoImagen) {
  const token = localStorage.getItem('lume_token');
  const formulario = new FormData();

  formulario.append('nombre', datos.nombre);
  formulario.append('descripcion', datos.descripcion);
  formulario.append('precio', String(datos.precio));
  formulario.append('categoria', datos.categoria);
  formulario.append('stock', String(datos.stock));

  if (archivoImagen) {
    formulario.append('imagen', archivoImagen);
  }

  const respuesta = await fetch(API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formulario,
  });

  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(resultado.message || 'No se pudo registrar el producto.');
  }

  return resultado;
}

// Actualizar producto con imagen
export async function actualizarProducto(id, datos, archivoImagen) {
  const token = localStorage.getItem('lume_token');
  const formulario = new FormData();

  formulario.append('nombre', datos.nombre);
  formulario.append('descripcion', datos.descripcion);
  formulario.append('precio', String(datos.precio));
  formulario.append('categoria', datos.categoria);
  formulario.append('stock', String(datos.stock));

  if (archivoImagen) {
    formulario.append('imagen', archivoImagen);
  }

  const respuesta = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formulario,
  });

  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(resultado.message || 'No se pudo actualizar el producto.');
  }

  return resultado;
}

// Desactivar producto
export async function desactivarProductoAPI(id) {
  const token = localStorage.getItem('lume_token');

  const respuesta = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(resultado.message || 'No se pudo desactivar el producto.');
  }

  return resultado;
}

// Reactivar producto
export async function reactivarProductoAPI(id) {
  const token = localStorage.getItem('lume_token');

  const respuesta = await fetch(`${API_URL}/${id}/reactivar`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(resultado.message || 'No se pudo reactivar el producto.');
  }

  return resultado;
}

// Eliminar producto definitivamente
export async function eliminarProductoDefinitivamenteAPI(id) {
  const token = localStorage.getItem('lume_token');

  const respuesta = await fetch(`${API_URL}/${id}/definitivo`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(
      resultado.message || 'No se pudo eliminar el producto definitivamente.'
    );
  }

  return resultado;
}

