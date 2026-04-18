import React from "react";
import ServiceCard from "./ServiceCard.jsx";
import FeatureIcon from "./FeatureIcon.jsx";

const ServicesSection = () => {
  const servicesData = [
    {
      title: "Online Video Consultations",
      items: [
        "Consult with certified doctors through HD video calls",
        "Test Reports",
        "Medical prescriptions",
        "Secure Payments",
      ],
    },
    {
      title: "Online Appointments",
      items: [
        "Book physical visits to clinics and hospitals",
        "Real-time Scheduling",
        "Electronic Notifications",
        "Queue Management",
      ],
    },
    {
      title: "AI Health Assistant",
      items: [
        "Automated chatbot for medical health guidance",
        "Care Reports",
        "Predictive Analysis",
        "Appointment Analytics",
      ],
    },
    {
      title: "E-Pharmacy Services",
      items: [
        "Order medications with prescription verification",
        "Prescription Upload",
        "Medicine Tracking",
        "Payment Gateway",
      ],
    },
    {
      title: "Digital Health Records",
      items: [
        "Secure storage and management of medical records",
        "Fast Access",
        "Data Security",
        "Report Generation",
      ],
    },
    {
      title: "Healthcare Security",
      items: [
        "All PHR is encrypted, data privacy ensured",
        "Secure Storage",
        "Data Backups",
        "HIPAA Compliance",
      ],
    },
  ];

  const featuresData = [
    { icon: "bi-clock", text: "24/7 Emergency Support" },
    { icon: "bi-globe", text: "Multi-Language Support" },
    { icon: "bi-shield", text: "Data Protection" },
    { icon: "bi-file-earmark-text", text: "Digital Reports" },
  ];

  return (
    <>
      <div className="text-center mb-4" data-aos="fade-up">
        <h5 className="fw-bold">Comprehensive Healthcare Services</h5>
        <p className="text-muted mb-5">
          e-ClinicX provides a complete telemedicine ecosystem designed for the
          diverse healthcare needs of Pakistani patients.
        </p>
      </div>

      <div className="row g-4">
        {servicesData.map((service, index) => (
          <ServiceCard
            key={index}
            title={service.title}
            items={service.items}
            delay={index * 100}
          />
        ))}
      </div>

      <div className="row text-center mt-5 g-4" data-aos="fade-up">
        {featuresData.map((feature, index) => (
          <FeatureIcon key={index} icon={feature.icon} text={feature.text} />
        ))}
      </div>
    </>
  );
};

export default ServicesSection;