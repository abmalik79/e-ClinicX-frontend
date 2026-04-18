import React from "react";
import { Link } from 'react-router-dom';

const AuthLayout = ({ children, title, subtitle, userType = "patient" }) => {
  return (
    <div className="min-vh-100 d-flex flex-column">
      {/* Top Bar - Exactly like Landing Page */}
      <div className="top-bar py-2 d-none d-lg-block"
           style={{
             background: 'linear-gradient(105deg, #4da32b, #095a2b)',
             color: 'white',
             height: '50px',
             boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
           }}>
        <div className="container h-100">
          <div className="d-flex justify-content-between align-items-center h-100">
            {/* Left Side: Emergency & Support Info */}
            <div className="d-flex align-items-center gap-4">
              {/* Emergency Number */}
              <div className="d-flex align-items-center">
                <div className="bg-white rounded-circle d-flex align-items-center justify-content-center me-2"
                     style={{ 
                       width: '28px', 
                       height: '28px',
                       boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
                     }}>
                  <i className="bi bi-telephone text-success fs-6"></i>
                </div>
                <div>
                  <div className="fw-bold" style={{ fontSize: '0.85rem' }}>Emergency</div>
                  <div className="fw-semibold" style={{ fontSize: '0.9rem' }}>
                    1122 / 1030
                  </div>
                </div>
              </div>

              {/* Support Email */}
              <div className="d-flex align-items-center">
                <div className="bg-white rounded-circle d-flex align-items-center justify-content-center me-2"
                     style={{ 
                       width: '28px', 
                       height: '28px',
                       boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
                     }}>
                  <i className="bi bi-envelope text-success fs-6"></i>
                </div>
                <div>
                  <div className="fw-bold" style={{ fontSize: '0.85rem' }}>Support</div>
                  <div className="fw-medium" style={{ fontSize: '0.9rem' }}>
                    support@eclinicx.com
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Login Buttons - Show opposite user type */}
            <div className="d-flex gap-2 align-items-center">
              {userType === "patient" ? (
                <Link 
                  to="/doctor-login" 
                  className="btn px-3 py-1 d-flex align-items-center"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    color: 'white',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    borderRadius: '20px',
                    fontSize: '0.85rem',
                    fontWeight: '500',
                    textDecoration: 'none'
                  }}
                >
                  <i className="bi bi-stethoscope me-1"></i>
                  Doctor Login
                </Link>
              ) : (
                <Link 
                  to="/patient-login" 
                  className="btn px-3 py-1 d-flex align-items-center"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.25)',
                    color: 'white',
                    border: '1px solid rgba(255, 255, 255, 0.4)',
                    borderRadius: '20px',
                    fontSize: '0.85rem',
                    fontWeight: '500',
                    textDecoration: 'none'
                  }}
                >
                  <i className="bi bi-person me-1"></i>
                  Patient Login
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar - Logo and Back Button */}
      <nav className="navbar navbar-light bg-white shadow-sm" 
           style={{ 
             padding: '1rem 0',
             border: 'none'
           }}>
        <div className="container">
          {/* Logo - Same as Landing Page */}
          <Link className="navbar-brand" to="/" style={{ padding: 0 }}>
            <img
              src="/logo.png" // Your logo from public folder
              alt="e-ClinicX Logo"
              style={{
                height: '50px',
                width: 'auto',
                maxWidth: '200px',
                filter: 'contrast(1.2) brightness(0.95) drop-shadow(0 2px 4px rgba(0,0,0,0.08))'
              }}
              className="d-inline-block align-middle"
            />
          </Link>

          {/* Back to Home Button */}
          <Link to="/" className="btn btn-outline-success">
            <i className="bi bi-arrow-left me-2"></i>
            Back to Home
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow-1 d-flex align-items-center justify-content-center py-4" 
            style={{ 
              background: 'linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%)',
              minHeight: 'calc(100vh - 170px)'
            }}>
        <div className="container py-4">
          {/* Page Title */}
          <div className="text-center mb-4">
            <h1 className="display-5 fw-bold mb-3" style={{ color: '#1a1a2e' }}>
              {title}
            </h1>
            {subtitle && (
              <p className="lead" style={{ color: '#555', maxWidth: '600px', margin: '0 auto' }}>
                {subtitle}
              </p>
            )}
          </div>
          
          {children}
        </div>
      </main>

      {/* Simple Minimal Footer */}
      <div className="py-3 text-center bg-white border-top">
        <div className="container">
          <p className="text-muted small mb-0">
            © 2025 e-ClinicX. All rights reserved. | 
            <Link to="/privacy" className="text-success text-decoration-none ms-2">Privacy</Link> | 
            <Link to="/terms" className="text-success text-decoration-none ms-2">Terms</Link> | 
            <Link to="/contact" className="text-success text-decoration-none ms-2">Contact</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;