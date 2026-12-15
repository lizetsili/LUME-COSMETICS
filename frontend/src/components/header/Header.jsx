
function Header({
  carritoCantidad,
  abrirLogin,
  abrirCarrito,
  usuarioActual,
  cerrarSesion,
  abrirAdministracion,
}) {
  return (
    <header className="header">
      <div className="logo">LUMÉ</div>

      <nav>
        <a href="#inicio">Inicio</a>
        <a href="#ofertas">Ofertas</a>
        <a href="#productos">Productos</a>
        <a href="#nosotros">Nosotros</a>
        <a href="#contacto">Contacto</a>
      </nav>

      {usuarioActual ? (
        <div className="usuario-header">
          <span>¡Hola, {usuarioActual.nombre}! 💗</span>

          {usuarioActual.rol === 'admin' && (
            <button
              className="boton-login"
              onClick={abrirAdministracion}
            >
              📦 Gestionar productos
            </button>
          )}

          <button className="boton-login" onClick={cerrarSesion}>
            Cerrar sesión
          </button>
        </div>
      ) : (
        <button className="boton-login" onClick={abrirLogin}>
          Iniciar sesión / Registrarse
        </button>
      )}

      <button className="carrito" onClick={abrirCarrito}>
        🛍️ Carrito ({carritoCantidad})
      </button>
    </header>
  );
}

export default Header;
