
import './Estadisticas.css';
import { jsPDF } from 'jspdf';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export default function Estadisticas({ productos, ventas = [] }) {

  // ESTADÍSTICAS DE PRODUCTOS
  const totalProductos = productos.length;

  const productosActivos = productos.filter(
    (producto) => producto.activo
  ).length;

  const productosDesactivados = productos.filter(
    (producto) => !producto.activo
  ).length;

  const categorias = ['Labios', 'Rostro', 'Ojos', 'Uñas', 'Fragancias'];

  const datosGrafica = categorias.map((categoria) => ({
    categoria,
    cantidad: productos.filter(
      (producto) =>
        producto.activo && producto.categoria === categoria
    ).length,
  }));

  // ESTADÍSTICAS DE VENTAS
  const totalVentas = ventas.reduce(
    (total, venta) => total + Number(venta.total || 0),
    0
  );

  const cantidadVentas = ventas.length;

  // DESCARGAR REPORTE PDF
  function descargarReportePDF() {
    if (ventas.length === 0) {
      alert('Todavía no hay ventas para generar el reporte.');
      return;
    }

    const doc = new jsPDF();
    let posicionY = 20;

    function escribirTexto(texto, x = 15, espacio = 7) {
      const lineas = doc.splitTextToSize(String(texto), 180);

      lineas.forEach((linea) => {
        if (posicionY > 275) {
          doc.addPage();
          posicionY = 20;
        }

        doc.text(linea, x, posicionY);
        posicionY += espacio;
      });
    }

    // ENCABEZADO
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.text('LUME COSMETICS', 105, posicionY, {
      align: 'center',
    });

    posicionY += 10;

    doc.setFontSize(15);
    doc.text('REPORTE DE VENTAS', 105, posicionY, {
      align: 'center',
    });

    posicionY += 10;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);

    escribirTexto(
      `Fecha de generacion: ${new Date().toLocaleString('es-BO')}`
    );

    escribirTexto(`Cantidad de compras: ${cantidadVentas}`);

    escribirTexto(`Total de ventas: Bs ${totalVentas.toFixed(2)}`);

    posicionY += 8;

    // DETALLE DE TODAS LAS VENTAS
    ventas.forEach((venta, indice) => {
      if (posicionY > 245) {
        doc.addPage();
        posicionY = 20;
      }

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);

      escribirTexto(`VENTA N. ${indice + 1}`);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);

      escribirTexto(`Fecha: ${venta.fecha || 'No registrada'}`);
      escribirTexto(`Cliente: ${venta.cliente || 'No registrado'}`);
      escribirTexto(`Correo: ${venta.correo || 'No registrado'}`);
      escribirTexto(`Telefono: ${venta.telefono || 'No registrado'}`);
      escribirTexto(`Direccion: ${venta.direccion || 'No registrada'}`);
      escribirTexto(`Metodo de pago: ${venta.pago || 'No registrado'}`);

      escribirTexto('Productos comprados:');

      const productosVenta = Array.isArray(venta.productos)
        ? venta.productos
        : [];

      productosVenta.forEach((producto) => {
        escribirTexto(
          `- ${producto.nombre || 'Producto'} | Cantidad: ${Number(producto.cantidad || 0)} | Precio: Bs ${Number(producto.precio || 0).toFixed(2)}`
        );
      });

      doc.setFont('helvetica', 'bold');

      escribirTexto(
        `TOTAL DE LA COMPRA: Bs ${Number(venta.total || 0).toFixed(2)}`
      );

      doc.setFont('helvetica', 'normal');

      posicionY += 8;
    });

    // PIE DEL REPORTE
    if (posicionY > 265) {
      doc.addPage();
      posicionY = 20;
    }

    doc.setFontSize(10);
    doc.text(
      'LUME COSMETICS - Reporte generado por el sistema',
      105,
      posicionY,
      { align: 'center' }
    );

    doc.save('reporte-ventas-lume.pdf');
  }

  return (
    <section className="estadisticas">

      {/* ESTADÍSTICAS DE PRODUCTOS */}
      <p className="pequeno">ESTADÍSTICAS</p>

      <h2>Resumen de LUMÉ COSMETICS 📊</h2>

      <p className="estadisticas-descripcion">
        Conoce el estado actual de nuestros productos.
      </p>

      <div className="estadisticas-tarjetas">

        <div className="estadistica-tarjeta">
          <span>🛍️</span>
          <h3>Total de productos</h3>
          <strong>{totalProductos}</strong>
        </div>

        <div className="estadistica-tarjeta">
          <span>💗</span>
          <h3>Productos activos</h3>
          <strong>{productosActivos}</strong>
        </div>

        <div className="estadistica-tarjeta">
          <span>📦</span>
          <h3>Productos desactivados</h3>
          <strong>{productosDesactivados}</strong>
        </div>

      </div>

      {/* GRÁFICA */}
      <h3 className="titulo-grafica">
        Productos por categoría
      </h3>

      <div className="grafica">
        <ResponsiveContainer width="100%" height={350}>
          <BarChart
            data={datosGrafica}
            margin={{ top: 15, right: 15, left: 0, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#f0dce1"
              vertical={false}
            />

            <XAxis
              dataKey="categoria"
              tick={{ fill: '#806b72', fontSize: 12 }}
              axisLine={{ stroke: '#ead2d8' }}
              tickLine={false}
            />

            <YAxis
              allowDecimals={false}
              tick={{ fill: '#806b72', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              contentStyle={{
                borderRadius: '12px',
                border: '1px solid #f0d8df',
                boxShadow: '0 4px 12px rgba(142,82,96,0.10)',
              }}
            />

            <Bar
              dataKey="cantidad"
              fill="#b76e79"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="estadisticas-categorias">
        {datosGrafica.map((dato) => (
          <div
            className="categoria-estadistica"
            key={dato.categoria}
          >
            <span>{dato.categoria}</span>
            <strong>{dato.cantidad} productos</strong>
          </div>
        ))}
      </div>

      {/* REPORTES DE VENTAS */}
      <div className="seccion-reportes">

        <p className="pequeno">REPORTES</p>

        <h2>Reporte de ventas 💗</h2>

        <p className="estadisticas-descripcion">
          Consulta las compras registradas en LUMÉ COSMETICS.
        </p>

        <div className="estadisticas-tarjetas">

          <div className="estadistica-tarjeta">
            <span>🛒</span>
            <h3>Total de compras</h3>
            <strong>{cantidadVentas}</strong>
          </div>

          <div className="estadistica-tarjeta">
            <span>💰</span>
            <h3>Ingresos registrados</h3>
            <strong>Bs {totalVentas.toFixed(2)}</strong>
          </div>

        </div>

        {/* BOTÓN PDF */}
        <button
          className="boton-descargar-reporte"
          onClick={descargarReportePDF}
          disabled={ventas.length === 0}
        >
          📄 Descargar reporte PDF
        </button>

        {/* TABLA DE VENTAS */}
        <h3 className="titulo-grafica">
          Historial de ventas
        </h3>

        {ventas.length === 0 ? (

          <p className="sin-ventas">
            Todavía no hay ventas registradas.
            Cuando se realice una compra, aparecerá aquí.
          </p>

        ) : (

          <div className="tabla-ventas-contenedor">
            <table className="tabla-ventas">

              <thead>
                <tr>
                  <th>N.º de venta</th>
                  <th>Fecha</th>
                  <th>Cliente</th>
                  <th>Correo</th>
                  <th>Teléfono</th>
                  <th>Dirección</th>
                  <th>Productos</th>
                  <th>Pago</th>
                  <th>Total</th>
                </tr>
              </thead>

              <tbody>
                {ventas.slice().reverse().map((venta, indice) => (

                  <tr key={venta.id || indice}>

                    <td>{ventas.length - indice}</td>

                    <td>{venta.fecha || 'No registrada'}</td>

                    <td>{venta.cliente || 'No registrado'}</td>

                    <td>{venta.correo || 'No registrado'}</td>

                    <td>{venta.telefono || 'No registrado'}</td>

                    <td>{venta.direccion || 'No registrada'}</td>

                    <td>
                      {Array.isArray(venta.productos) &&
                        venta.productos.map((producto, i) => (
                          <div
                            key={`${venta.id}-${i}`}
                            className="producto-tabla"
                          >
                            {producto.nombre} x {producto.cantidad}

                            <small>
                              Bs {
                                (
                                  Number(producto.precio || 0) *
                                  Number(producto.cantidad || 0)
                                ).toFixed(2)
                              }
                            </small>
                          </div>
                        ))}
                    </td>

                    <td>{venta.pago || 'No registrado'}</td>

                    <td className="total-tabla">
                      Bs {Number(venta.total || 0).toFixed(2)}
                    </td>

                  </tr>

                ))}
              </tbody>

            </table>
          </div>

        )}

      </div>

    </section>
  );
}
