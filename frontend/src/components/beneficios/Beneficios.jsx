
import './Beneficios.css';

export default function Beneficios() {
  return (
    <section className="beneficios">
      <p className="pequeno">
        ¿POR QUÉ ELEGIRNOS?
      </p>

      <h2>
        Todo lo que necesitas para sentirte hermosa
      </h2>

      <div className="beneficios-grid">
        <div className="beneficio">
          <div className="beneficio-icono">
            ✨
          </div>

          <h3>
            Calidad garantizada
          </h3>

          <p>
            Seleccionamos productos de calidad
            para cuidar y resaltar tu belleza.
          </p>
        </div>

        <div className="beneficio">
          <div className="beneficio-icono">
            💗
          </div>

          <h3>
            Cuidado personal
          </h3>

          <p>
            Productos pensados para que puedas
            cuidar tu piel todos los días.
          </p>
        </div>

        <div className="beneficio">
          <div className="beneficio-icono">
            🚚
          </div>

          <h3>
            Entrega rápida
          </h3>

          <p>
            Recibe tus productos de forma rápida
            y segura.
          </p>
        </div>
      </div>
    </section>
  );
}
