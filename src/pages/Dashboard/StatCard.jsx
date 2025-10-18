// src/components/Dashboard/StatCard.jsx
import React from "react";

const StatCard = ({ title, value, icon, color }) => {
  return (
    <div className={`card shadow-sm border-${color}`}>
      <div className="card-body d-flex align-items-center justify-content-between">
        <div>
          <h6 className="text-muted mb-1">{title}</h6>
          <h3 className={`text-${color}`}>{value}</h3>
        </div>
        <div style={{ fontSize: "2rem" }}>{icon}</div>
      </div>
    </div>
  );
};

export default StatCard;
