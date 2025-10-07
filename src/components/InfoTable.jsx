import React from "react";
import tablaResistenciasImage from "../assets/tabla-resistencias.jpg"; 

const InfoTable = () => (
  <div className="info">
    <h2>Tabla de valores</h2>
    
    <img 
      src={tablaResistenciasImage} 
      alt="Tabla de Código de Colores de Resistencias"
      className="tabla-resistencias-img" 
    />
    
  </div>
);

export default InfoTable;