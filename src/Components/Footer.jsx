import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-4 pb-3">
      <div className="container">
        {/* Main Content Grid - Fixed gutters */}
        <div className="row gy-4 mb-4">
          {/* Brand & Description */}
          <div className="col-lg-4">
            <div className="mb-3">
              <h2 className="h3 fw-bold mb-2"> {/* Smaller heading */}
                e-ClinicX
              </h2>
              <p className="text-white-60 mb-3 small" style={{ lineHeight: '1.5' }}>
                Pakistan's leading telemedicine platform providing accessible, affordable, and quality healthcare services.
              </p>
              
              {/* Follow Us */}
              <div>
                <h6 className="fw-semibold mb-2 small text-uppercase" style={{ letterSpacing: '1px', color: '#ccc' }}>
                  Follow Us
                </h6>
                <div className="d-flex gap-3">
                  <a href="#" className="text-white-60 hover-text-white" style={{ fontSize: '1.1rem' }}>
                    <i className="bi bi-instagram"></i>
                  </a>
                  <a href="#" className="text-white-60 hover-text-white" style={{ fontSize: '1.1rem' }}>
                    <i className="bi bi-linkedin"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Services Section */}
          <div className="col-6 col-lg-2 col-md-4">
            <h6 className="fw-semibold mb-3 small text-uppercase" style={{ letterSpacing: '1px', color: '#ccc' }}>
              Services
            </h6>
            <ul className="list-unstyled">
              {['Book Appointment', 'Video Consultation', 'Health Records', 'e-Pharmacy'].map((item, index) => (
                <li key={index} className="mb-2">
                  <a href="#" className="text-white-60 text-decoration-none hover-text-white d-flex align-items-center">
                    <i className="bi bi-chevron-right me-1" style={{ fontSize: '0.7rem' }}></i>
                    <span className="small">{item}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div className="col-6 col-lg-3 col-md-4">
            <h6 className="fw-semibold mb-3 small text-uppercase" style={{ letterSpacing: '1px', color: '#ccc' }}>
              Contact
            </h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <div className="d-flex">
                  <i className="bi bi-geo-alt text-white-60 me-2" style={{ fontSize: '0.9rem' }}></i>
                  <span className="text-white-60 small">
                    PMAS-Arid Agriculture University, Rawalpindi
                  </span>
                </div>
              </li>
              <li className="mb-2">
                <div className="d-flex">
                  <i className="bi bi-telephone text-white-60 me-2" style={{ fontSize: '0.9rem' }}></i>
                  <div className="small">
                    <div className="text-white-60">Emergency: +82-51-8082-000</div>
                    <div className="text-white-60">Support: +82-51-9280-334</div>
                  </div>
                </div>
              </li>
              <li className="mb-2">
                <div className="d-flex">
                  <i className="bi bi-envelope text-white-60 me-2" style={{ fontSize: '0.9rem' }}></i>
                  <div className="small">
                    <div className="text-white-60">support@e-clinicx.pk</div>
                  </div>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter Section */}
          <div className="col-lg-3 col-md-4">
            <h6 className="fw-semibold mb-3 small text-uppercase" style={{ letterSpacing: '1px', color: '#ccc' }}>
              Newsletter
            </h6>
            <p className="text-white-60 mb-2 small">
              Get health tips and exclusive offers.
            </p>
            
            {/* Email Subscription */}
            <div className="mb-3">
              <div className="input-group input-group-sm">
                <input 
                  type="email" 
                  className="form-control bg-dark border-white-30 text-white py-1 px-2" 
                  placeholder="Your email"
                  style={{ fontSize: '0.8rem' }}
                />
                <button 
                  className="btn btn-success btn-sm px-2"
                  style={{ fontSize: '0.8rem' }}
                >
                  <i className="bi bi-arrow-right"></i>
                </button>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <div className="d-flex flex-wrap gap-2">
                <span className="badge py-1 px-2 d-flex align-items-center"
                      style={{
                        backgroundColor: 'rgba(67, 230, 18, 0.6)',
                        fontSize: '0.7rem'
                      }}>
                  <i className="bi bi-shield-check me-1" style={{ fontSize: '0.7rem' }}></i>
                  ISO 27001
                </span>
                <span className="badge py-1 px-2 d-flex align-items-center"
                      style={{
                        backgroundColor: 'rgba(47, 95, 228, 0.84)',
                        fontSize: '0.7rem'
                      }}>
                  <i className="bi bi-shield-check me-1" style={{ fontSize: '0.7rem' }}></i>
                  HIPAA
                </span>
                <span className="badge py-1 px-2 d-flex align-items-center"
                      style={{
                        backgroundColor: 'rgba(207, 13, 120, 0.68)',
                        fontSize: '0.7rem'
                      }}>
                  <i className="bi bi-shield-check me-1" style={{ fontSize: '0.7rem' }}></i>
                  SSL
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-top border-white-20 my-3"></div>

        {/* Bottom Section */}
        <div className="row align-items-center">
          <div className="col-md-6 mb-2 mb-md-0">
            <p className="text-white-50 mb-0 small">
              © 2025 e-ClinicX. All rights reserved.
            </p>
          </div>
          
          <div className="col-md-6 text-md-end">
            <div className="d-flex flex-wrap justify-content-md-end gap-3">
              {['Privacy', 'Terms', 'Disclaimer', 'Cookies'].map((item) => (
                <a key={item} href="#" className="text-white-50 text-decoration-none hover-text-white small">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .text-white-60 { color: rgba(255, 255, 255, 0.6) !important; }
        .text-white-50 { color: rgba(255, 255, 255, 0.5) !important; }
        .border-white-20 { border-color: rgba(255, 255, 255, 0.2) !important; }
        .border-white-30 { border-color: rgba(255, 255, 255, 0.3) !important; }
        .hover-text-white:hover { color: #fff !important; transition: color 0.2s ease; }
        
        /* Fix input focus */
        .form-control:focus {
          border-color: #4da32b !important;
          box-shadow: 0 0 0 0.1rem rgba(77, 163, 43, 0.25) !important;
        }
        
        /* Ensure no overflow */
        .container {
          overflow-x: hidden;
          padding-left: 15px;
          padding-right: 15px;
        }
        
        .row {
          margin-left: -8px;
          margin-right: -8px;
        }
        
        [class*="col-"] {
          padding-left: 8px;
          padding-right: 8px;
        }
        
        /* Mobile adjustments */
        @media (max-width: 768px) {
          .container {
            padding-left: 12px;
            padding-right: 12px;
          }
          
          .badge {
            font-size: 0.65rem !important;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;