import React from "react";

const FeatureIcon = ({ icon, text }) => {
  return (
    <div className="col-md-3 col-6">
      <i className={`bi ${icon} fs-1 text-success mb-2`}></i>
      <p className="fw-medium">{text}</p>
    </div>
  );
};

export default FeatureIcon;