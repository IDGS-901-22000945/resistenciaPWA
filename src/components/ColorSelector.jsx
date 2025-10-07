import React from "react";

const ColorSelector = ({ label, colors, setColor }) => (
  <div className="selector">
    <label>{label}:</label>
    <select
      onChange={(e) =>
        setColor(colors.find((c) => c.name === e.target.value))
      }
    >
      {colors.map((c) => (
        <option key={c.name} value={c.name}>
          {c.name}
        </option>
      ))}
    </select>
  </div>
);

export default ColorSelector;
