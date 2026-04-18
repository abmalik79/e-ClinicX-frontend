import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import medicalBg from "../assets/medical-bg.jpg";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  const navLinks = [
    { path: "/", label: "Home", icon: "bi-house" },
    { path: "/find-doctors", label: "Find Doctors", icon: "bi-search" },
    { path: "/services", label: "Services", icon: "bi-heart-pulse" },
    { path: "/e-pharmacy", label: "e-Pharmacy", icon: "bi-capsule" },
    { path: "/about", label: "About Us", icon: "bi-info-circle" },
  ];

  return (
    <>
      {/* Top Bar - Made Smaller */}
      <div
        className="top-bar d-none d-lg-block"
        style={{
          background: "linear-gradient(105deg, #4da32b, #095a2b)",
          color: "white",
          height: "40px", // Reduced from 50px
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1001,
        }}
      >
        <div className="container h-100">
          <div className="d-flex justify-content-between align-items-center h-100">
            {/* Left Side: Emergency & Support Info - Smaller text */}
            <div className="d-flex align-items-center gap-3">
              {/* Emergency Number */}
              <div className="d-flex align-items-center">
                <div
                  className="bg-white rounded-circle d-flex align-items-center justify-content-center me-1"
                  style={{
                    width: "22px", // Reduced from 28px
                    height: "22px", // Reduced from 28px
                    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                  }}
                >
                  <i className="bi bi-telephone text-success" style={{ fontSize: "0.75rem" }}></i>
                </div>
                <div>
                  <div className="fw-bold" style={{ fontSize: "0.7rem", lineHeight: 1.2 }}>
                    Emergency
                  </div>
                  <div className="fw-semibold" style={{ fontSize: "0.75rem", lineHeight: 1.2 }}>
                    1122 / 1030
                  </div>
                </div>
              </div>

              {/* Support Email */}
              <div className="d-flex align-items-center">
                <div
                  className="bg-white rounded-circle d-flex align-items-center justify-content-center me-1"
                  style={{
                    width: "22px", // Reduced from 28px
                    height: "22px", // Reduced from 28px
                    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                  }}
                >
                  <i className="bi bi-envelope text-success" style={{ fontSize: "0.75rem" }}></i>
                </div>
                <div>
                  <div className="fw-bold" style={{ fontSize: "0.7rem", lineHeight: 1.2 }}>
                    24/7 Support
                  </div>
                  <div className="fw-medium" style={{ fontSize: "0.75rem", lineHeight: 1.2 }}>
                    support@eclinicx.com
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Login Buttons - Smaller */}
            <div className="d-flex gap-2 align-items-center">
              {/* Doctor Login Button - Smaller */}
              <Link
                to="/doctor-login"
                className="btn px-2 py-0 d-flex align-items-center"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.15)",
                  color: "white",
                  border: "1px solid rgba(255, 255, 255, 0.3)",
                  borderRadius: "15px",
                  fontSize: "0.7rem",
                  fontWeight: "500",
                  textDecoration: "none",
                  height: "26px", // Fixed height
                }}
              >
                <i className="bi bi-stethoscope me-1" style={{ fontSize: "0.7rem" }}></i>
                Doctor Login
              </Link>

              {/* Patient Login Button - Smaller */}
              <Link
                to="/patient-login"
                className="btn px-2 py-0 d-flex align-items-center"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.25)",
                  color: "white",
                  border: "1px solid rgba(255, 255, 255, 0.4)",
                  borderRadius: "15px",
                  fontSize: "0.7rem",
                  fontWeight: "500",
                  textDecoration: "none",
                  height: "26px", // Fixed height
                }}
              >
                <i className="bi bi-person me-1" style={{ fontSize: "0.7rem" }}></i>
                Patient Login
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar - Smaller */}
      <nav
        className={`navbar navbar-expand-lg navbar-light bg-white ${
          scrolled ? "shadow-sm" : ""
        }`}
        style={{
          padding: "0.3rem 0", // Reduced from 1rem
          transition: "all 0.3s ease",
          border: "none",
          position: "fixed",
          top: "40px", // Matches top bar height
          left: 0,
          right: 0,
          zIndex: 1000,
          boxShadow: scrolled ? "0 2px 10px rgba(0,0,0,0.1)" : "none",
        }}
      >
        <div className="container">
          {/* Logo - Smaller but still prominent */}
          <Link className="navbar-brand" to="/" style={{ padding: 0 }}>
            <img
              src="/logo.png"
              alt="e-ClinicX Logo"
              style={{
                height: "50px", // Reduced from 100px
                width: "auto", // Auto width to maintain aspect ratio
                maxWidth: "150px", // Limit maximum width
                filter: "contrast(1.2) brightness(0.95) drop-shadow(0 2px 4px rgba(0,0,0,0.08))",
              }}
              className="d-inline-block align-middle"
            />
          </Link>

          {/* Mobile Navigation Toggle - Smaller */}
          <button
            className="navbar-toggler border-0"
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              padding: "0.3rem 0.5rem", // Reduced
              outline: "none",
              boxShadow: "none",
            }}
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" style={{ width: "1.2rem", height: "1.2rem" }}></span>
          </button>

          {/* Navigation Menu */}
          <div
            className={`collapse navbar-collapse ${mobileMenuOpen ? "show" : ""}`}
            id="navbarNav"
          >
            {/* Navigation Links - Centered */}
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 d-none d-lg-flex">
              <li className="nav-item">
                <span
                  className="text-muted fw-medium"
                  style={{ fontSize: "0.8rem", opacity: 0.8 }} // Smaller text
                >
                  Pakistan's First Telemedicine Platform
                </span>
              </li>
            </ul>

            {/* Navigation Buttons - Right Side */}
            <div className="d-flex flex-column flex-lg-row align-items-start align-items-lg-center ms-lg-auto gap-2 gap-lg-3">
              {/* Navigation Links - Smaller */}
              <div className="d-flex flex-wrap gap-1 gap-lg-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    className={`nav-link fw-semibold px-2 py-1 ${isActive(link.path)}`}
                    to={link.path}
                    style={{
                      color: isActive(link.path) ? "#4da32b" : "#1a1a2e",
                      fontSize: "0.85rem", // Reduced from 1rem
                      borderRadius: "6px",
                      transition: "all 0.2s",
                      textDecoration: "none",
                      position: "relative",
                    }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <i className={`${link.icon} me-1 d-lg-none`} style={{ fontSize: "0.8rem" }}></i>
                    {link.label}
                    {isActive(link.path) && (
                      <span
                        className="position-absolute bottom-0 start-50 translate-middle-x"
                        style={{
                          width: "15px", // Smaller indicator
                          height: "2px", // Thinner
                          backgroundColor: "#4da32b",
                          borderRadius: "2px",
                        }}
                      ></span>
                    )}
                  </Link>
                ))}
              </div>

              {/* Book Now Button - Smaller */}
              <Link
                className="btn px-3 py-1 fw-bold d-flex align-items-center justify-content-center"
                to="/book-now"
                style={{
                  background: "linear-gradient(135deg, #4da32b, #095a2b)",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  fontSize: "0.85rem", // Reduced from 1rem
                  minWidth: "110px", // Reduced from 140px
                  height: "32px", // Fixed height
                  boxShadow: "0 2px 8px rgba(77, 163, 43, 0.25)",
                  transition: "all 0.3s ease",
                  textDecoration: "none",
                }}
                onClick={() => setMobileMenuOpen(false)}
              >
                <i className="bi bi-calendar-check me-1" style={{ fontSize: "0.8rem" }}></i>
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Spacer to prevent content hiding under fixed navbar */}
      <div
        style={{
          height: scrolled ? "100px" : "100px", // Reduced from 130px/150px
          transition: "height 0.3s ease",
        }}
      ></div>

      {/* Mobile Menu Backdrop */}
      {mobileMenuOpen && (
        <div
          className="d-lg-none position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
          style={{ zIndex: 999 }}
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}

      {/* Add to index.css */}
      <style jsx>{`
        /* Active link styles */
        .nav-link.active {
          color: #4da32b !important;
          background-color: rgba(77, 163, 43, 0.05);
        }

        /* Hover effects */
        .nav-link:hover {
          color: #4da32b !important;
          background-color: rgba(77, 163, 43, 0.05);
        }

        .btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(77, 163, 43, 0.35) !important;
        }

        /* Mobile menu styles */
        @media (max-width: 992px) {
          .navbar-collapse {
            position: fixed;
            top: 90px; // Adjusted for smaller header
            left: 0;
            right: 0;
            background-color: white;
            padding: 1rem;
            border-radius: 0 0 10px 10px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            max-height: calc(100vh - 90px);
            overflow-y: auto;
            z-index: 1000;
          }

          .nav-link {
            padding: 0.6rem 1rem !important;
            margin: 0.2rem 0;
            font-size: 0.95rem !important;
          }

          .btn {
            margin-top: 0.5rem;
            width: 100%;
          }
        }

        /* Smooth transitions */
        a,
        button {
          transition: all 0.2s ease;
        }

        /* Fixed navbar animation */
        .fixed-top {
          animation: slideDown 0.3s ease;
        }

        @keyframes slideDown {
          from {
            transform: translateY(-100%);
          }
          to {
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
};

export default Header;