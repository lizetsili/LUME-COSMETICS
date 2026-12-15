
import './Ofertas.css';

import labial from '../../assets/productos/labial.jpg';
import crema from '../../assets/productos/crema.jpg';
import perfume from '../../assets/productos/perfume.jpg';

function Ofertas({ agregarAlCarrito }) {
  return (
    <section id="ofertas" className="oferta">
      <p className="pequeno">OFERTA ESPECIAL</p>
      <h2>Hasta 30% de descuento</h2>
      <p>Encuentra tus productos favoritos a un precio especial.</p>

      <div className="ofertas-grid">
        <div className="oferta-producto">
          <img src={labial} alt="Labial Velvet" />
          <h3>Labial Velvet</h3>
          <p><del>Bs. 45</del></p>
          <strong>Bs. 35</strong>
          <br />
          <button
            onClick={() =>
              agregarAlCarrito({
                nombre: 'Labial Velvet',
                precioOferta: 35
              })
            }
          >
            Comprar
          </button>
        </div>

        <div className="oferta-producto">
          <img src={crema} alt="Crema Facial" />
          <h3>Crema Facial</h3>
          <p><del>Bs. 60</del></p>
          <strong>Bs. 45</strong>
          <br />
          <button
            onClick={() =>
              agregarAlCarrito({
                nombre: 'Crema Facial',
                precioOferta: 45
              })
            }
          >
            Comprar
          </button>
        </div>

        <div className="oferta-producto">
          <img src={perfume} alt="Perfume Rose" />
          <h3>Perfume Rose</h3>
          <p><del>Bs. 85</del></p>
          <strong>Bs. 65</strong>
          <br />
          <button
            onClick={() =>
              agregarAlCarrito({
                nombre: 'Perfume Rose',
                precioOferta: 65
              })
            }
          >
            Comprar
          </button>
        </div>
      </div>
    </section>
  );
}

export default Ofertas;
