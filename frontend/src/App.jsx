
import { useState, useEffect } from 'react';

import './App.css';
import './components/header/Header.css';
import './components/producto/Producto.css';
import './components/ofertas/Ofertas.css';
import './components/nosotros/Nosotros.css';
import './components/contacto/Contacto.css';
import './components/footer/Footer.css';

// COMPONENTES
import Portada from './components/portada/Portada.jsx';
import Beneficios from './components/beneficios/Beneficios.jsx';
import Carrito from './components/carrito/Carrito.jsx';
import FormularioCompra from './components/compra/FormularioCompra.jsx';
import Estadisticas from './components/estadisticas/Estadisticas.jsx';
import Login from './components/login/Login.jsx';
import GestionarProductos from './components/administracion/GestionarProductos.jsx';
import RegistroAccesos from './components/administracion/RegistroAccesos.jsx';
import Header from './components/header/Header.jsx';
import Producto from './components/producto/Producto.jsx';
import Ofertas from './components/ofertas/Ofertas.jsx';
import Nosotros from './components/nosotros/Nosotros.jsx';
import Contacto from './components/contacto/Contacto.jsx';
import Footer from './components/footer/Footer.jsx';
import RestablecerPassword from './components/login/restablecercontra/RestablecerPassword.jsx';

import { obtenerProductos, obtenerProductosDesactivados, crearProducto, actualizarProducto, desactivarProductoAPI, reactivarProductoAPI,eliminarProductoDefinitivamenteAPI} from './services/productoService';
import {
  registrarAcceso,
  obtenerAccesos,
  limpiarAccesos,
} from './services/accesosService';
function App() {

  // PRODUCTOS
  const [productos, setProductos] = useState([]);
    
// CARGAR PRODUCTOS DESDE MYSQL
useEffect(() => {
  async function cargarProductos() {
    try {
      const [activos, desactivados] = await Promise.all([
        obtenerProductos(),
        obtenerProductosDesactivados(),
      ]);

      const productosBD = [...activos, ...desactivados].map((producto) => ({
  ...producto,
  imagen: producto.imagen
  ? `http://localhost:3000${producto.imagen}`
  : '',
}));

      setProductos(productosBD);
    } catch (error) {
  console.error('Error al cargar productos:', error);
  alert('Error al cargar productos: ' + error.message);
} finally {
      
    }
  }

  cargarProductos();
}, []);


  // ADMINISTRACIÓN
  const [nombreProducto, setNombreProducto] = useState('');
  const [descripcionProducto, setDescripcionProducto] = useState('');
  const [precioProducto, setPrecioProducto] = useState('');
  const [categoriaProducto, setCategoriaProducto] = useState('Labios');
  const [stockProducto, setStockProducto] = useState('0'); //guarda la cantidad del producto
  const [mostrarAdmin, setMostrarAdmin] = useState(false);
  
  const [productoEditando, setProductoEditando] = useState(null);
  const [mostrarEstadisticas, setMostrarEstadisticas] = useState(false);
  const [mostrarRegistros, setMostrarRegistros] = useState(false);


  // CARRITO
  const [carrito, setCarrito] = useState([]);
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [formularioCompra, setFormularioCompra] = useState(false);

  // REGISTRO DE VENTAS
  const [ventas, setVentas] = useState(() => {
    const ventasGuardadas = localStorage.getItem('lume_ventas');

    if (ventasGuardadas) {
      try {
        return JSON.parse(ventasGuardadas);
      } catch (error) {
        console.error('Error al recuperar ventas:', error);
      }
    }

    return [];
  });

  // GUARDAR VENTAS AUTOMÁTICAMENTE
  useEffect(() => {
    localStorage.setItem('lume_ventas', JSON.stringify(ventas));
  }, [ventas]);

  // REGISTRO DE ACCESOS
const [registros, setRegistros] = useState(() => {
  const guardados = localStorage.getItem('lume_accesos');

  try {
    return guardados ? JSON.parse(guardados) : [];
  } catch (error) {
    console.error('Error al recuperar accesos:', error);
    return [];
  }
});

// GUARDAR ACCESOS AUTOMÁTICAMENTE
useEffect(() => {
  localStorage.setItem('lume_accesos', JSON.stringify(registros));
}, [registros]);

// CARGAR REGISTROS DESDE MYSQL
useEffect(() => {
  async function cargarAccesos() {
    try {
      const datos = await obtenerAccesos();
      setRegistros(datos);
    } catch (error) {
      console.error('Error al cargar accesos:', error);
    }
  }

  cargarAccesos();
}, []);


  // DATOS DE COMPRA
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [direccion, setDireccion] = useState('');
  const [pago, setPago] = useState('');

  // FILTROS Y DETALLES
  const [categoria, setCategoria] = useState('Todos');
  const [busqueda, setBusqueda] = useState('');

  // LOGIN
  const [loginAbierto, setLoginAbierto] = useState(false);
  const [esAdmin, setEsAdmin] = useState(false);
  const [usuarioActual, setUsuarioActual] = useState(null);

  
  // FUNCIONES DEL CARRITO
  function agregarAlCarrito(productoRecibido) {
    const productoEncontrado =
      typeof productoRecibido === 'object' && productoRecibido !== null
        ? productos.find((producto) =>
            productoRecibido.id != null
              ? producto.id === productoRecibido.id
              : producto.nombre === productoRecibido.nombre
          )
        : productos.find(
            (producto) => producto.nombre === productoRecibido
          );

    if (!productoEncontrado) {
      alert('No se encontró el producto.');
      return;
    }

    const precioAplicado =
      productoRecibido?.precioOferta != null
        ? Number(productoRecibido.precioOferta)
        : Number(productoEncontrado.precio);

    const nuevoProducto = {
      id: productoEncontrado.id,
      nombre: productoEncontrado.nombre,
      precio: precioAplicado,
      cantidad: 1
    };

    setCarrito((anterior) => {
      const existe = anterior.find(
        (producto) => producto.id === nuevoProducto.id
      );

      if (existe) {
        return anterior.map((producto) =>
          producto.id === nuevoProducto.id
            ? {
                ...producto,
                precio: nuevoProducto.precio,
                cantidad: Number(producto.cantidad || 0) + 1
              }
            : producto
        );
      }

      return [...anterior, nuevoProducto];
    });

    setCarritoAbierto(true);
  }


  function aumentarCantidad(id) {
    setCarrito((anterior) =>
      anterior.map((producto) =>
        producto.id === id
          ? {
              ...producto,
              cantidad: Math.max(1, Number(producto.cantidad || 0)) + 1,
            }
          : producto
      )
    );
  }

  function disminuirCantidad(id) {
    setCarrito((anterior) =>
      anterior
        .map((producto) =>
          producto.id === id
            ? {
                ...producto,
                cantidad: Number(producto.cantidad || 0) - 1,
              }
            : producto
        )
        .filter((producto) => producto.cantidad > 0)
    );
  }

  function eliminarDelCarrito(id) {
    setCarrito((anterior) =>
      anterior.filter((producto) => producto.id !== id)
    );
  }

  function vaciarCarrito() {
    setCarrito([]);
  }

  // REGISTRAR O ACTUALIZAR PRODUCTO
  

async function registrarProducto(archivoImagen) {
  if (
    nombreProducto.trim() === '' ||
    descripcionProducto.trim() === '' ||
    precioProducto.trim() === '' ||
    stockProducto.trim() === ''
  ) {
    alert('Completa todos los campos del producto.');
    return false;
  }

  const precio = Number(precioProducto);
  const stock = Number(stockProducto);

  if (!Number.isFinite(precio) || precio <= 0) {
    alert('Ingresa un precio válido mayor que cero.');
    return false;
  }

  if (!Number.isInteger(stock) || stock < 0) {
    alert('Ingresa una cantidad de stock válida.');
    return false;
  }

  const datosProducto = {
    nombre: nombreProducto.trim(),
    descripcion: descripcionProducto.trim(),
    precio,
    categoria: categoriaProducto,
    stock,
  };

  try {
    if (productoEditando !== null) {
      const actualizado = await actualizarProducto(
        productoEditando,
        datosProducto,
        archivoImagen
      );

      setProductos((anterior) =>
        anterior.map((producto) =>
          String(producto.id) === String(productoEditando)
            ? {
                ...producto,
                ...actualizado,
                imagen: actualizado.imagen
                  ? `http://localhost:3000${actualizado.imagen}`
                  : producto.imagen,
              }
            : producto
        )
      );

      alert('¡Producto actualizado correctamente! 💗');
    } else {
      const nuevo = await crearProducto(datosProducto, archivoImagen);

      setProductos((anterior) => [
        ...anterior,
        {
          ...nuevo,
          imagen: nuevo.imagen
  ? `http://localhost:3000${nuevo.imagen}`
  : '',
        },
      ]);

      alert('¡Producto registrado correctamente! 💗');
    }

    cancelarEdicion();
    return true;

  } catch (error) {
    console.error('Error al guardar producto:', error);
    alert(error.message || 'No se pudo guardar el producto.');
    return false;
  }
}
  // EDITAR PRODUCTO
function editarProducto(producto) {
  setProductoEditando(producto.id);
  setNombreProducto(producto.nombre);
  setDescripcionProducto(producto.descripcion);
  setPrecioProducto(String(producto.precio));
  setCategoriaProducto(producto.categoria);
  setStockProducto(String(producto.stock ?? 0));
  setMostrarAdmin(true);
}
// DESACTIVAR PRODUCTO
async function desactivarProducto(id) {
  const confirmar = window.confirm(
    '¿Seguro que deseas desactivar este producto?'
  );

  if (!confirmar) return;

  try {
    const productoActualizado = await desactivarProductoAPI(id);

    setProductos((anterior) =>
      anterior.map((producto) =>
        producto.id === id
          ? { ...producto, ...productoActualizado }
          : producto
      )
    );

    alert('Producto desactivado correctamente 💗');
  } catch (error) {
    console.error('Error al desactivar producto:', error);
    alert(error.message || 'No se pudo desactivar el producto.');
  }
}


  
// REACTIVAR PRODUCTO
async function reactivarProducto(id) {
  try {
    const productoActualizado = await reactivarProductoAPI(id);

    setProductos((anterior) =>
      anterior.map((producto) =>
        producto.id === id
          ? { ...producto, ...productoActualizado }
          : producto
      )
    );

    alert('¡Producto reactivado correctamente! 💗');
  } catch (error) {
    console.error('Error al reactivar producto:', error);
    alert(error.message || 'No se pudo reactivar el producto.');
  }
}

 //ELIMINAR PRODUCTO DEFINITIVAMENTE
async function eliminarProductoDefinitivamente(id) {
  const confirmar = window.confirm(
    '¿Estás segura de eliminar definitivamente este producto? Esta acción no se puede deshacer.'
  );

  if (!confirmar) return;

  try {
    await eliminarProductoDefinitivamenteAPI(id);

    setProductos((anterior) =>
      anterior.filter((producto) => producto.id !== id)
    );

    alert('Producto eliminado definitivamente 💗');
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    alert(error.message || 'No se pudo eliminar el producto.');
  }
}



  // CANCELAR EDICIÓN
  function cancelarEdicion() {
    setProductoEditando(null);
    setNombreProducto('');
    setDescripcionProducto('');
    setPrecioProducto('');
    setCategoriaProducto('Labios');
    setStockProducto('0');
  }

  // TOTAL DEL CARRITO
  const totalCompra = carrito.reduce(
    (total, producto) =>
      total +
      Number(producto.precio || 0) *
        Number(producto.cantidad || 0),
    0
  );

  // CONFIRMAR COMPRA
  function confirmarCompra() {
    if (carrito.length === 0) {
      alert('Tu carrito está vacío.');
      return;
    }

    if (
      !nombre.trim() ||
      !correo.trim() ||
      !telefono.trim() ||
      !direccion.trim() ||
      !pago
    ) {
      alert('⚠️ Completa todos los campos, por favor.');
      return;
    }

    if (nombre.trim().length < 3) {
      alert('⚠️ El nombre debe tener al menos 3 caracteres.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) {
      alert('⚠️ Ingresa un correo electrónico válido.');
      return;
    }

    const numeroTelefono = telefono.replace(/\D/g, '');

    if (numeroTelefono.length < 7 || numeroTelefono.length > 15) {
      alert('⚠️ Ingresa un número de teléfono válido.');
      return;
    }

    if (direccion.trim().length < 5) {
      alert('La dirección debe tener al menos 5 caracteres.');
      return;
    }

    if (!['Tarjeta', 'QR', 'Efectivo'].includes(pago)) {
      alert('Selecciona un método de pago válido.');
      return;
    }

    // GUARDAR LA VENTA
    const nuevaVenta = {
      id: Date.now(),
      fecha: new Date().toLocaleString('es-BO'),
      cliente: nombre.trim(),
      correo: correo.trim(),
      telefono: telefono.trim(),
      direccion: direccion.trim(),
      pago: pago,
      productos: carrito.map((producto) => ({
        ...producto,
        precio: Number(producto.precio),
        cantidad: Number(producto.cantidad),
      })),
      total: totalCompra,
    };

    setVentas((anterior) => [...anterior, nuevaVenta]);

    // LIMPIAR FORMULARIO Y CARRITO
    setFormularioCompra(false);
    setCarrito([]);
    setCarritoAbierto(false);

    setNombre('');
    setCorreo('');
    setTelefono('');
    setDireccion('');
    setPago('');
  }
  // CERRAR SESIÓN Y REGISTRAR SALIDA
const cerrarSesion = async () => {
  // ELIMINAR TOKEN JWT
localStorage.removeItem('lume_token');
console.log('USUARIO AL CERRAR SESIÓN:', usuarioActual);
if (usuarioActual) {
  try {
    const nuevoRegistro = await registrarAcceso({
      usuario: usuarioActual.nombre,
      correo: usuarioActual.correo,
      evento: 'Salida',
      rol: usuarioActual.rol === 'admin' ? 'Administrador' : 'Cliente',
    });

    setRegistros((anterior) => [
      nuevoRegistro,
      ...anterior,
    ]);
  } catch (error) {
    console.error('Error al registrar salida:', error);
  }
}

  setEsAdmin(false);
  setMostrarAdmin(false);
  setMostrarEstadisticas(false);
  setMostrarRegistros(false);
  setUsuarioActual(null);
  setLoginAbierto(false);
}
  // PÁGINA PARA RESTABLECER CONTRASEÑA
  if (window.location.pathname === '/restablecer-password') {
    return (
      <div className="pagina-login">
        <RestablecerPassword
          onVolver={() => {
            window.location.href = '/';
          }}
        />
      </div>
    );
  }
  // PÁGINA DE REGISTRO DE ACCESOS
if (esAdmin && mostrarAdmin && mostrarRegistros) {
  return (
    <div className="pagina-admin">
      <header className="encabezado-admin">
        <h1>LUMÉ COSMETICS</h1>

        <button
          className="boton-volver-icono"
          onClick={() => setMostrarRegistros(false)}
          title="Volver a administración"
        >
          ←
        </button>
      </header>

      <div className="contenido-admin">
        <RegistroAccesos
  registros={registros}
  limpiarRegistros={async () => {
    try {
      await limpiarAccesos();
      setRegistros([]);
    } catch (error) {
      console.error('Error al limpiar historial:', error);
      alert('No se pudo limpiar el historial.');
    }
  }}
/>
      </div>
    </div>
  );
}

  // PÁGINA DE ESTADÍSTICAS
  if (esAdmin && mostrarAdmin && mostrarEstadisticas) {
    return (
      <div className="pagina-estadisticas">
        <header className="encabezado-estadisticas">
          <h1>LUMÉ COSMETICS</h1>

          <button
            className="boton-volver-icono"
            onClick={() => setMostrarEstadisticas(false)}
            title="Volver a administración"
          >
            ←
          </button>
        </header>

        <div className="contenido-estadisticas">
          <h2>Panel de estadísticas 📊</h2>
          <p>Resumen de los productos de LUMÉ COSMETICS.</p>

          <Estadisticas
            productos={productos}
            ventas={ventas}
          />
        </div>
      </div>
    );
  }

  
  // PÁGINA DE ADMINISTRACIÓN
  if (esAdmin && mostrarAdmin && !mostrarEstadisticas) {
    return (
      <div className="pagina-admin">
        <header className="encabezado-admin">
          <h1>LUMÉ COSMETICS</h1>

          <button
  className="boton-volver-icono"
  onClick={() => {
    setMostrarAdmin(false);
    setMostrarEstadisticas(false);
    setMostrarRegistros(false);
    setProductoEditando(null);
  }}
  title="Volver a la tienda"
>
  🏠
</button>
        </header>

        <div className="contenido-admin">
          <h2>Panel de administración 💗</h2>
          <p>Gestiona los productos de tu tienda.</p>

          {/* MENÚ DE ADMINISTRACIÓN */}
          <div className="admin-menu">

            {/* GESTIONAR PRODUCTOS */}
            <button
              className={`admin-menu-boton ${!mostrarEstadisticas && !mostrarRegistros ? 'activo' : ''}`}
              onClick={() => {
                setMostrarEstadisticas(false);
                setMostrarRegistros(false);
              }}
            >
              <span>📦</span>
              Gestionar productos
            </button>

            {/* ESTADÍSTICAS */}
            <button
              className={`admin-menu-boton ${mostrarEstadisticas ? 'activo' : ''}`}
              onClick={() => {
                setMostrarEstadisticas(true);
                setMostrarRegistros(false);
              }}
            >
              <span>📊</span>
              Estadísticas
            </button>

            {/* REGISTRO DE ACCESOS */}
            <button
              className={`admin-menu-boton ${mostrarRegistros ? 'activo' : ''}`}
              onClick={() => {
                setMostrarRegistros(true);
                setMostrarEstadisticas(false);
              }}
            >
              <span>🔐</span>
              Registro de accesos
            </button>

          </div>

          {/* GESTIÓN DE PRODUCTOS */}
          <GestionarProductos
            productos={productos}
            nombreProducto={nombreProducto}
            setNombreProducto={setNombreProducto}
            descripcionProducto={descripcionProducto}
            setDescripcionProducto={setDescripcionProducto}
            precioProducto={precioProducto}
            setPrecioProducto={setPrecioProducto}
            stockProducto={stockProducto}
setStockProducto={setStockProducto}
            categoriaProducto={categoriaProducto}
            setCategoriaProducto={setCategoriaProducto}
            productoEditando={productoEditando}
            registrarProducto={registrarProducto}
            editarProducto={editarProducto}
            desactivarProducto={desactivarProducto}
            reactivarProducto={reactivarProducto}
            eliminarProductoDefinitivamente={eliminarProductoDefinitivamente}
            cancelarEdicion={cancelarEdicion}
          />
        </div>
      </div>
    );
  }

  // PÁGINA PRINCIPAL
  return (
    <>
      <Header
  carritoCantidad={carrito.reduce(
    (total, producto) =>
      total + Number(producto.cantidad || 0),
    0
  )}
  abrirLogin={() => setLoginAbierto(true)}
  abrirCarrito={() => setCarritoAbierto(!carritoAbierto)}
  usuarioActual={usuarioActual}
  cerrarSesion={cerrarSesion}
  abrirAdministracion={() => {
    setMostrarAdmin(true);
    setMostrarEstadisticas(false);
    setMostrarRegistros(false);
  }}
/>

      {/* LOGIN */}
{loginAbierto && (
  <Login
    onCerrar={() => setLoginAbierto(false)}
    onLogin={async (usuario) => {
      // REGISTRAR INGRESO
try {
  const nuevoRegistro = await registrarAcceso({
    usuario: usuario.nombre,
    correo: usuario.correo,
    evento: 'Ingreso',
    rol: usuario.rol === 'admin' ? 'Administrador' : 'Cliente',
  });

  setRegistros((anterior) => [
    nuevoRegistro,
    ...anterior,
  ]);
} catch (error) {
  console.error('Error al registrar ingreso:', error);
}

      // GUARDAR USUARIO ACTUAL
      setUsuarioActual(usuario);

      // SI ES ADMINISTRADOR
if (usuario.rol === 'admin') {
  setEsAdmin(true);
  setMostrarAdmin(false);
  setMostrarEstadisticas(false);
  setMostrarRegistros(false);
}

      // CERRAR VENTANA DE LOGIN
      setLoginAbierto(false);
    }}
  />
)}

      {/* CARRITO */}
      <Carrito
        carrito={carrito}
        eliminarDelCarrito={eliminarDelCarrito}
        aumentarCantidad={aumentarCantidad}
        disminuirCantidad={disminuirCantidad}
        vaciarCarrito={vaciarCarrito}
        comprar={() => setFormularioCompra(true)}
        carritoAbierto={carritoAbierto}
        setCarritoAbierto={setCarritoAbierto}
      />

      {/* FORMULARIO DE COMPRA */}
      {formularioCompra && (
        <FormularioCompra
          nombre={nombre}
          setNombre={setNombre}
          correo={correo}
          setCorreo={setCorreo}
          telefono={telefono}
          setTelefono={setTelefono}
          direccion={direccion}
          setDireccion={setDireccion}
          pago={pago}
          setPago={setPago}
          carrito={carrito}
          totalCompra={totalCompra}
          confirmarCompra={confirmarCompra}
          cancelarCompra={() => setFormularioCompra(false)}
        />
      )}

      <main>
        <Portada />

        {/* PRODUCTOS */}
        <Producto
          productos={productos}
          categoria={categoria}
          setCategoria={setCategoria}
          busqueda={busqueda}
          setBusqueda={setBusqueda}
          agregarAlCarrito={agregarAlCarrito}
        />

        <Beneficios />

        {/* OFERTAS */}
        <Ofertas agregarAlCarrito={agregarAlCarrito} />

        {/* NOSOTROS */}
        <Nosotros />

        {/* CONTACTO */}
        <Contacto />
      </main>

      {/* PIE DE PÁGINA */}
      <Footer />
    </>
  );
}

export default App;
