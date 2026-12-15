
import './RegistroAccesos.css';

export default function RegistroAccesos({ registros, limpiarRegistros }) {
  function confirmarLimpieza() {
    const confirmar = window.confirm(
      '¿Estás segura de que deseas eliminar todo el historial de accesos?'
    );

    if (confirmar) {
      limpiarRegistros();
    }
  }

  return (
    <div className="registro-accesos">
      <h2>Registro de accesos 🔐</h2>

      <p>Historial de ingresos y salidas del sistema.</p>

      {registros.length > 0 && (
        <button
          className="boton-limpiar-registros"
          onClick={confirmarLimpieza}
        >
          🗑️ Limpiar historial
        </button>
      )}

      {registros.length === 0 ? (
        <div className="registro-vacio">
          <span>📋</span>
          <p>Todavía no existen registros de acceso.</p>
        </div>
      ) : (
        <div className="tabla-registros">
          <table>
            <thead>
  <tr>
    <th>Usuario</th>
    <th>Correo</th>
    <th>Fecha y hora</th>
    <th>Evento</th>
    <th>Rol</th>
    <th>IP</th>
    <th>Navegador</th>
  </tr>
</thead>

            <tbody>
  {registros.map((registro) => (
    <tr key={registro.id}>
      <td>{registro.usuario}</td>
      <td>{registro.correo}</td>
      <td>{new Date(registro.fecha).toLocaleString('es-BO')}</td>
      <td>{registro.evento}</td>
      <td>{registro.rol}</td>
      <td>{registro.ip || 'No disponible'}</td>
      <td>{registro.navegador || 'No disponible'}</td>
    </tr>
  ))}
</tbody>
          </table>
        </div>
      )}
    </div>
  );
}
