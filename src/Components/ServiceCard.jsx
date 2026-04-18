import React from "react";

const ServiceCard = ({ title, items, delay }) => {
  return (
    <div className="col-md-4" data-aos="fade-up" data-aos-delay={delay}>
      <div className="p-4 h-100 bg-white rounded shadow-sm border">
        <h6 className="fw-bold text-success">{title}</h6>
        <ul className="ps-3 mt-2">
          {items.map((item, index) => (
            <li key={index} className="text-muted mb-1">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ServiceCard;