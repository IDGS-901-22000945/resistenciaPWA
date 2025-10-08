import React from "react";

const InfoTable = () => (
  <div className="info">
    <h2>Tabla de valores</h2>

    <div className="tabla-container">
      <table className="tabla-resistencias">
        <thead>
          <tr>
            <th>Color</th>
            <th>Banda 1</th>
            <th>Banda 2</th>
            <th>Banda 3</th>
            <th>Multiplicador</th>
            <th>Tolerancia</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className="negro">Negro</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1% (F)</td></tr>
          <tr><td className="marron">Marrón</td><td>1</td><td>1</td><td>1</td><td>10</td><td>2% (G)</td></tr>
          <tr><td className="rojo">Rojo</td><td>2</td><td>2</td><td>2</td><td>100</td><td>–</td></tr>
          <tr><td className="naranja">Naranja</td><td>3</td><td>3</td><td>3</td><td>1K</td><td>–</td></tr>
          <tr><td className="amarillo">Amarillo</td><td>4</td><td>4</td><td>4</td><td>10K</td><td>–</td></tr>
          <tr><td className="verde">Verde</td><td>5</td><td>5</td><td>5</td><td>100K</td><td>0.5% (D)</td></tr>
          <tr><td className="azul">Azul</td><td>6</td><td>6</td><td>6</td><td>1M</td><td>0.25% (C)</td></tr>
          <tr><td className="violeta">Violeta</td><td>7</td><td>7</td><td>7</td><td>10M</td><td>0.1% (B)</td></tr>
          <tr><td className="gris">Gris</td><td>8</td><td>8</td><td>8</td><td>100M</td><td>0.05% (A)</td></tr>
          <tr><td className="blanco">Blanco</td><td>9</td><td>9</td><td>9</td><td>1G</td><td>–</td></tr>
          <tr><td className="oro">Oro</td><td>–</td><td>–</td><td>–</td><td>0.1</td><td>5% (J)</td></tr>
          <tr><td className="plata">Plata</td><td>–</td><td>–</td><td>–</td><td>0.001</td><td>10% (K)</td></tr>
          <tr><td>Ninguno</td><td>–</td><td>–</td><td>–</td><td>–</td><td>20%</td></tr>
        </tbody>
      </table>
    </div>
  </div>
);

export default InfoTable;
