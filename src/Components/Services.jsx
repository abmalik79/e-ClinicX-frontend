import React from 'react';
import Layout from '../Components/Layout';

const Services = () => {
  const services = [
    {
      title: 'Video Consultations',
      description: 'HD video calls with certified doctors from your home',
      features: ['Instant connection', 'Prescription delivery', 'Follow-up sessions', 'Multi-language support'],
      icon: 'bi-camera-video',
      color: '#4da32b'
    },
    {
      title: 'E-Pharmacy',
      description: 'Order medicines with prescription verification',
      features: ['Prescription upload', 'Medicine tracking', 'Doorstep delivery', 'Generic alternatives'],
      icon: 'bi-capsule',
      color: '#20c997'
    },
    {
      title: 'Health Records',
      description: 'Secure digital storage of medical history',
      features: ['Lifetime storage', 'Easy sharing', 'Report analysis', 'Access anywhere'],
      icon: 'bi-file-medical',
      color: '#0d6c36'
    },
    {
      title: 'AI Health Assistant',
      description: 'Smart symptom checker and health guidance',
      features: ['Symptom analysis', 'Health tips', 'Appointment reminders', 'Medication alerts'],
      icon: 'bi-robot',
      color: '#ff6b6b'
    },
    {
      title: 'Emergency Services',
      description: '24/7 emergency support and ambulance',
      features: ['Instant response', 'Hospital network', 'Family alerts', 'GPS tracking'],
      icon: 'bi-ambulance',
      color: '#ff4757'
    },
    {
      title: 'Corporate Health',
      description: 'Healthcare solutions for organizations',
      features: ['Employee wellness', 'Health checkups', 'Mental health', 'Insurance tie-ups'],
      icon: 'bi-building',
      color: '#3742fa'
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%)' }}>
        <div className="container py-5">
          <div className="row text-center">
            <div className="col-lg-8 mx-auto">
              <h1 className="display-4 fw-bold mb-4" style={{ color: '#1a1a2e' }}>
                Comprehensive <span style={{ color: '#4da32b' }}>Healthcare Services</span>
              </h1>
              <p className="lead mb-4" style={{ color: '#555' }}>
                From online consultations to medicine delivery, we provide end-to-end 
                healthcare solutions for every need.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            {services.map((service, index) => (
              <div className="col-lg-4 col-md-6" key={index}>
                <div className="card h-100 border-0 shadow-sm hover-lift">
                  <div className="card-body p-4">
                    <div className="d-flex align-items-start mb-4">
                      <div className="rounded-circle d-flex align-items-center justify-content-center me-3"
                           style={{ 
                             width: '60px', 
                             height: '60px', 
                             backgroundColor: `${service.color}15`
                           }}>
                        <i className={`bi ${service.icon} fs-3`} style={{ color: service.color }}></i>
                      </div>
                      <div>
                        <h4 className="fw-bold mb-2">{service.title}</h4>
                        <p className="text-muted mb-0">{service.description}</p>
                      </div>
                    </div>

                    <ul className="list-unstyled mb-4">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="mb-2 d-flex align-items-center">
                          <i className="bi bi-check-circle-fill me-2" style={{ color: service.color }}></i>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <a href="#" className="btn btn-outline-success w-100">
                      Learn More <i className="bi bi-arrow-right ms-2"></i>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="fw-bold">How It Works</h2>
              <p className="text-muted">Get started in 4 simple steps</p>
            </div>
          </div>
          
          <div className="row">
            <div className="col-lg-3 col-md-6 text-center mb-4">
              <div className="position-relative mb-3">
                <div className="bg-success rounded-circle d-inline-flex align-items-center justify-content-center"
                     style={{ width: '80px', height: '80px' }}>
                  <i className="bi bi-search text-white fs-3"></i>
                </div>
                <div className="position-absolute top-0 start-100 translate-middle bg-success text-white rounded-circle d-flex align-items-center justify-content-center"
                     style={{ width: '30px', height: '30px' }}>
                  1
                </div>
              </div>
              <h5 className="fw-bold">Find Doctor</h5>
              <p className="text-muted">Search by specialty, symptoms, or doctor name</p>
            </div>
            
            <div className="col-lg-3 col-md-6 text-center mb-4">
              <div className="position-relative mb-3">
                <div className="bg-success rounded-circle d-inline-flex align-items-center justify-content-center"
                     style={{ width: '80px', height: '80px' }}>
                  <i className="bi bi-calendar-check text-white fs-3"></i>
                </div>
                <div className="position-absolute top-0 start-100 translate-middle bg-success text-white rounded-circle d-flex align-items-center justify-content-center"
                     style={{ width: '30px', height: '30px' }}>
                  2
                </div>
              </div>
              <h5 className="fw-bold">Book Appointment</h5>
              <p className="text-muted">Choose date, time, and consultation type</p>
            </div>
            
            <div className="col-lg-3 col-md-6 text-center mb-4">
              <div className="position-relative mb-3">
                <div className="bg-success rounded-circle d-inline-flex align-items-center justify-content-center"
                     style={{ width: '80px', height: '80px' }}>
                  <i className="bi bi-camera-video text-white fs-3"></i>
                </div>
                <div className="position-absolute top-0 start-100 translate-middle bg-success text-white rounded-circle d-flex align-items-center justify-content-center"
                     style={{ width: '30px', height: '30px' }}>
                  3
                </div>
              </div>
              <h5 className="fw-bold">Consult Online</h5>
              <p className="text-muted">Connect via video call at scheduled time</p>
            </div>
            
            <div className="col-lg-3 col-md-6 text-center mb-4">
              <div className="position-relative mb-3">
                <div className="bg-success rounded-circle d-inline-flex align-items-center justify-content-center"
                     style={{ width: '80px', height: '80px' }}>
                  <i className="bi bi-prescription2 text-white fs-3"></i>
                </div>
                <div className="position-absolute top-0 start-100 translate-middle bg-success text-white rounded-circle d-flex align-items-center justify-content-center"
                     style={{ width: '30px', height: '30px' }}>
                  4
                </div>
              </div>
              <h5 className="fw-bold">Get Treatment</h5>
              <p className="text-muted">Receive prescription and medicine delivery</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-3 col-6 text-center">
              <div className="p-4">
                <h2 className="fw-bold display-6 text-success">50K+</h2>
                <p className="text-muted mb-0">Patients Served</p>
              </div>
            </div>
            <div className="col-md-3 col-6 text-center">
              <div className="p-4">
                <h2 className="fw-bold display-6 text-success">1200+</h2>
                <p className="text-muted mb-0">Doctors</p>
              </div>
            </div>
            <div className="col-md-3 col-6 text-center">
              <div className="p-4">
                <h2 className="fw-bold display-6 text-success">150K+</h2>
                <p className="text-muted mb-0">Consultations</p>
              </div>
            </div>
            <div className="col-md-3 col-6 text-center">
              <div className="p-4">
                <h2 className="fw-bold display-6 text-success">24/7</h2>
                <p className="text-muted mb-0">Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;