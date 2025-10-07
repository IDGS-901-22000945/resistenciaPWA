import React, { useState } from "react";
// 1. ELIMINADA la importación de ResistorDisplay
import ColorSelector from "./components/ColorSelector.jsx";
import InfoTable from "./components/InfoTable.jsx";
import "./App.css";

function App() {
  const colors = [
    { name: "Negro", value: 0, multiplier: 1, tolerance: "-", hex: "#000000" },
    { name: "Marrón", value: 1, multiplier: 10, tolerance: "±1%", hex: "#8B4513" },
    { name: "Rojo", value: 2, multiplier: 100, tolerance: "±2%", hex: "#FF0000" },
    { name: "Naranja", value: 3, multiplier: 1000, tolerance: "-", hex: "#FFA500" },
    { name: "Amarillo", value: 4, multiplier: 10000, tolerance: "-", hex: "#FFFF00" },
    { name: "Verde", value: 5, multiplier: 100000, tolerance: "±0.5%", hex: "#008000" },
    { name: "Azul", value: 6, multiplier: 1000000, tolerance: "±0.25%", hex: "#0000FF" },
    { name: "Violeta", value: 7, multiplier: 10000000, tolerance: "±0.1%", hex: "#8A2BE2" },
    { name: "Gris", value: 8, multiplier: 100000000, tolerance: "±0.05%", hex: "#808080" },
    { name: "Blanco", value: 9, multiplier: 1000000000, tolerance: "-", hex: "#FFFFFF" },
    { name: "Oro", value: null, multiplier: 0.1, tolerance: "±5%", hex: "#FFD700" },
    { name: "Plata", value: null, multiplier: 0.01, tolerance: "±10%", hex: "#C0C0C0" },
    { name: "Nada", value: null, multiplier: null, tolerance: "±20%", hex: "#2a2a2a" }
  ];

  const [band1, setBand1] = useState(colors.find(c => c.name === "Marrón"));
  const [band2, setBand2] = useState(colors.find(c => c.name === "Negro"));
  const [multiplier, setMultiplier] = useState(colors.find(c => c.name === "Rojo"));
  const [tolerance, setTolerance] = useState(colors.find(c => c.name === "Oro")); 

  const val1 = band1.value ?? 0;
  const val2 = band2.value ?? 0;
  const mult = multiplier.multiplier ?? 1;
  
  const calculatedValue = ((val1 * 10) + val2) * mult;
  
  const valueDisplay = isNaN(calculatedValue) ? "0" : calculatedValue.toLocaleString();
  const toleranceDisplay = tolerance.tolerance.replace("±", "").replace("%", "") || "0";

  return (
    <div className="app">
      <h1>Calculadora de Resistencias</h1>
      
      <InfoTable colors={colors} />
      
      <div className="selectors">
        <ColorSelector label="1ra Banda" colors={colors.filter(c => c.value !== null)} setColor={setBand1} />
        <ColorSelector label="2da Banda" colors={colors.filter(c => c.value !== null)} setColor={setBand2} />
        <ColorSelector label="Multiplicador" colors={colors.filter(c => c.multiplier !== null)} setColor={setMultiplier} />
        <ColorSelector label="Tolerancia" colors={colors.filter(c => c.tolerance !== "-")} setColor={setTolerance} />
      </div>

      <p className="value">
        Valor: <strong>{valueDisplay} Ω ± {toleranceDisplay}%</strong>
      </p>
    </div>
  );
};

export default App;