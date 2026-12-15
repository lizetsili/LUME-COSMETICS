
import './Contacto.css';

function Contacto() {
  return (
    <section id="contacto" className="contacto">
      <p className="pequeno">CONTÁCTANOS</p>
      <h2>Estamos aquí para ti 💗</h2>

      <p className="contacto-descripcion">
        ¿Tienes alguna pregunta? Escríbenos, estaremos encantados de
        ayudarte.
      </p>

      <div className="contacto-grid">
        <div className="contacto-item">
          <div className="contacto-icono">📍</div>
          <h3>Ubicación</h3>
          <p>La Paz, Bolivia</p>
        </div>

        <div className="contacto-item">
          <div className="contacto-icono">📞</div>
          <h3>Teléfono</h3>
          <p>+591 73721672</p>
        </div>

        <div className="contacto-item">
          <div className="contacto-icono">📧</div>
          <h3>Correo</h3>
          <p>contacto@lumecosmetics.com</p>
        </div>
      </div>
    </section>
  );
}

export default Contacto;
