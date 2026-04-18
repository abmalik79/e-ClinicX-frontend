import React from "react";

const StatCard = ({ number, label }) => {
  return (
    <div className="col-md-2 col-6"> {}
      <div className="p-3 border rounded bg-white h-100">
        <h6 className="fw-bold text-success mb-1">{number}</h6>
        <p className="mb-0 text-muted small">{label}</p>
      </div>
    </div>
  );
};

export default StatCard;