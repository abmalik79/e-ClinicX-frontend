import React from 'react';
import Layout from '../Components/Layout';

const AboutUs = () => {
  const team = [
    { name: 'Dr. Ahmed Khan', role: 'Medical Director', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face' },
   { name: 'Dr. Habib Khan', role: 'Operations Head', image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=200&h=200&fit=crop&crop=face' },
    { name: 'Ali Raza', role: 'Tech Lead', image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200&h=200&fit=crop&crop=face' },
    { name: 'Fatima Noor', role: 'Patient Care', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face' },
  ];

  const milestones = [
    { year: '2020', title: 'Founded', description: 'Started with 10 doctors in Islamabad' },
    { year: '2021', title: 'App Launch', description: 'Mobile app launched on Play Store & App Store' },
    { year: '2022', title: 'National Expansion', description: 'Expanded to 50+ cities across Pakistan' },
    { year: '2023', title: '1000+ Doctors', description: 'Network reached 1000+ certified doctors' },
    { year: '2024', title: 'E-Pharmacy', description: 'Launched medicine delivery service' },
    { year: '2025', title: 'AI Integration', description: 'Integrated AI health assistant' },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%)' }}>
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-4" style={{ color: '#1a1a2e' }}>
                About <span style={{ color: '#4da32b' }}>e-ClinicX</span>
              </h1>
              <p className="lead mb-4" style={{ color: '#555' }}>
                We are revolutionizing healthcare in Pakistan by making it accessible, 
                affordable, and convenient for everyone.
              </p>
              <div className="d-flex gap-3">
                <button className="btn btn-success btn-lg px-4">
                  <i className="bi bi-play-circle me-2"></i>
                  Watch Our Story
                </button>
                <button className="btn btn-outline-success btn-lg px-4">
                  <i className="bi bi-download me-2"></i>
                  Company Profile
                </button>
              </div>
            </div>
            <div className="col-lg-6">
              <img 
                src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Healthcare Team"
                className="img-fluid rounded-4 shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-5">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-5">
                  <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4"
                       style={{ width: '70px', height: '70px' }}>
                    <i className="bi bi-bullseye fs-3 text-success"></i>
                  </div>
                  <h3 className="fw-bold mb-3">Our Mission</h3>
                  <p className="text-muted fs-5">
                    To make quality healthcare accessible to every Pakistani, regardless of 
                    location or economic status, through innovative telemedicine solutions.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-5">
                  <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4"
                       style={{ width: '70px', height: '70px' }}>
                    <i className="bi bi-eye fs-3 text-success"></i>
                  </div>
                  <h3 className="fw-bold mb-3">Our Vision</h3>
                  <p className="text-muted fs-5">
                    To become Pakistan's most trusted healthcare platform, serving 
                    10 million patients by 2030 with comprehensive digital health services.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="fw-bold">Our Values</h2>
              <p className="text-muted">What drives us every day</p>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-md-3 col-6">
              <div className="text-center p-4">
                <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                     style={{ width: '70px', height: '70px' }}>
                  <i className="bi bi-heart fs-3 text-success"></i>
                </div>
                <h6 className="fw-bold">Compassion</h6>
                <p className="text-muted small">Patient care with empathy and understanding</p>
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div className="text-center p-4">
                <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                     style={{ width: '70px', height: '70px' }}>
                  <i className="bi bi-shield-check fs-3 text-success"></i>
                </div>
                <h6 className="fw-bold">Integrity</h6>
                <p className="text-muted small">Honest and transparent in all our dealings</p>
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div className="text-center p-4">
                <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                     style={{ width: '70px', height: '70px' }}>
                  <i className="bi bi-lightbulb fs-3 text-success"></i>
                </div>
                <h6 className="fw-bold">Innovation</h6>
                <p className="text-muted small">Continuously improving healthcare delivery</p>
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div className="text-center p-4">
                <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                     style={{ width: '70px', height: '70px' }}>
                  <i className="bi bi-people fs-3 text-success"></i>
                </div>
                <h6 className="fw-bold">Inclusivity</h6>
                <p className="text-muted small">Healthcare for all, without discrimination</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-5">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="fw-bold">Our Journey</h2>
              <p className="text-muted">Milestones in our growth story</p>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <div className="timeline">
                {milestones.map((milestone, index) => (
                  <div className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`} key={index}>
                    <div className="timeline-content">
                      <div className="timeline-year">{milestone.year}</div>
                      <h5 className="fw-bold">{milestone.title}</h5>
                      <p className="text-muted">{milestone.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="fw-bold">Our Leadership</h2>
              <p className="text-muted">The team behind e-ClinicX</p>
            </div>
          </div>
          <div className="row g-4">
            {team.map((member, index) => (
              <div className="col-lg-3 col-md-6" key={index}>
                <div className="card border-0 shadow-sm text-center">
                  <div className="card-body p-4">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="rounded-circle mb-3"
                      style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                    />
                    <h5 className="fw-bold mb-1">{member.name}</h5>
                    <p className="text-success mb-3">{member.role}</p>
                    <div className="d-flex justify-content-center gap-2">
                      <a href="#" className="text-muted">
                        <i className="bi bi-linkedin"></i>
                      </a>
                      <a href="#" className="text-muted">
                        <i className="bi bi-twitter"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-5">
        <div className="container">
          <div className="card border-0 shadow-lg" style={{ 
            background: 'linear-gradient(135deg, #4da32b, #095a2b)',
            color: 'white'
          }}>
            <div className="card-body p-5 text-center">
              <h2 className="fw-bold mb-3">Join Our Mission</h2>
              <p className="mb-4" style={{ opacity: '0.9' }}>
                Be part of revolutionizing healthcare in Pakistan. Whether you're a doctor 
                or a patient, we have a place for you.
              </p>
              <div className="d-flex flex-wrap justify-content-center gap-3">
                <button className="btn btn-light btn-lg px-4">
                  <i className="bi bi-stethoscope me-2"></i>
                  Join as Doctor
                </button>
                <button className="btn btn-outline-light btn-lg px-4">
                  <i className="bi bi-briefcase me-2"></i>
                  Careers
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AboutUs;