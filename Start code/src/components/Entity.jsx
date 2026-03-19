import React from "react";

function Entity({ name, health }) {
  const percentage = Math.max(health, 0);

  const getBarColor = (hp) => {
    if (hp > 60) return "#1D9E75";
    if (hp > 30) return "#EF9F27";
    return "#E24B4A";
  };

  return (
    <div className="entity">
      <h3>{name}</h3>
      <p>{health} / 100</p>
      <div style={{
        width: "100%",
        backgroundColor: "#e0e0e0",
        borderRadius: "4px",
        height: "10px",
        overflow: "hidden"
      }}>
        <div style={{
          width: `${percentage}%`,
          height: "100%",
          borderRadius: "4px",
          backgroundColor: getBarColor(health),
          transition: "width 0.3s ease, background-color 0.3s ease"
        }} />
      </div>
    </div>
  );
}

export default Entity;