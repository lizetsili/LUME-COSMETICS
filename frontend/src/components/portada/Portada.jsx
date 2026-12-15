
import './Portada.css';

export default function Portada() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-text">
        <p className="pequeno">
          BELLEZA • CUIDADO • ELEGANCIA
        </p>

        <h1>
          Descubre tu
          <br />
          <span>belleza natural</span>
        </h1>

        <p>
          Cosméticos seleccionados para resaltar
          tu belleza y cuidar tu piel todos los días.
        </p>

        <a href="#productos" className="btn-principal">
          Comprar ahora
        </a>
      </div>

      <div className="hero-product">
        <div className="circulo">
          💄
        </div>

        <div className="decoracion">
          ✨
        </div>
      </div>
    </section>
  );
}
