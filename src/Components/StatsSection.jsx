import React from "react";
import StatCard from "./StatCard.jsx";

const StatsSection = () => {
  const statsData = [
    { number: "50,000+", label: "Registered Patients" },
    { number: "1200+", label: "Qualified Doctors" },
    { number: "150,000+", label: "Consultations Completed" },
    { number: "24/7", label: "Available Support" },
    { number: "4.8/5", label: "Patient Satisfaction" },
    { number: "1972", label: "Years of Experience" },
  ];

  return (
    <div className="text-center mb-5" data-aos="fade-up">
      <h5 className="fw-bold">Trusted by Thousands of Patients</h5>
      <p className="text-muted">
        Join our growing community of patients who trust e-ClinicX for their
        healthcare needs across Pakistan.
      </p>
      <div className="row text-center g-4 mb-5" data-aos="fade-up">
        {statsData.map((stat, index) => (
          <StatCard key={index} number={stat.number} label={stat.label} />
        ))}
      </div>
    </div>
  );
};

export default StatsSection;