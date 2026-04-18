import medicalBg from '../assets/medical-bg.jpg'; 

const HeroSection = () => {
  return (
    <section
      className="hero-section w-100"
      style={{
        backgroundImage: `linear-gradient(rgba(59, 148, 24, 0.85), rgba(9, 81, 90, 0.9)), url(${medicalBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: 'auto', // Changed from 90vh
        padding: '60px 0', // Added explicit padding instead of relying on vh
        width: '100%',
        overflow: 'hidden', // Prevent any internal overflow
        position: 'relative',
      }}
    >
      <div className="container" style={{ overflow: 'hidden' }}>
        <div className="row align-items-center g-4"> {/* Added gutter control */}
          <div className="col-md-7" data-aos="fade-right">
            <div
              className="tag-box d-inline-block" // Ensures it doesn't overflow
              data-aos="fade-down"
              style={{
                background: "rgba(255,255,255,0.2)",
                padding: "8px 16px", // Reduced padding
                borderRadius: "50px",
                marginBottom: "20px",
                fontSize: "13px", // Slightly smaller
                color: "white",
                whiteSpace: "nowrap", // Prevent text wrapping
                maxWidth: "100%", // Ensure it doesn't overflow
              }}
            >
              50,00+ مریضوں کا اعتماد | Trusted by Patients
            </div>
            
            <h1 className="fw-bold text-white mb-3" style={{ fontSize: 'clamp(1.8rem, 5vw, 3rem)' }}> {/* Responsive font */}
              Heal Faster,
              <br />
              Smarter, Kinder
            </h1>
            
            <p
              className="hero-text text-white mb-4"
              style={{ 
                fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
                lineHeight: '1.5',
                maxWidth: '100%'
              }}
              data-aos="fade-up"
              data-aos-delay="100"
            >
              Pakistan's first comprehensive telemedicine platform connecting
              you with qualified doctors in Urdu, English, and Punjabi.
              Get instant consultation, manage health records, and order medicines —
              all from home.
            </p>

            {/* Stats Row - Fixed for mobile */}
            <div className="row g-2 g-md-3 mt-3 mb-4" data-aos="fade-up" data-aos-delay="200">
              <div className="col-4">
                <div
                  className="stats-box text-center p-2 p-md-3"
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    borderRadius: "12px",
                    backdropFilter: "blur(6px)",
                    color: "white",
                  }}
                >
                  <h5 className="fw-bold mb-0" style={{ fontSize: 'clamp(1rem, 4vw, 1.5rem)' }}>24/7</h5>
                  <p className="mb-0 small" style={{ fontSize: 'clamp(0.7rem, 2vw, 0.9rem)' }}>Available</p>
                </div>
              </div>
              <div className="col-4">
                <div
                  className="stats-box text-center p-2 p-md-3"
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    borderRadius: "12px",
                    backdropFilter: "blur(6px)",
                    color: "white",
                  }}
                >
                  <h5 className="fw-bold mb-0" style={{ fontSize: 'clamp(1rem, 4vw, 1.5rem)' }}>1200+</h5>
                  <p className="mb-0 small" style={{ fontSize: 'clamp(0.7rem, 2vw, 0.9rem)' }}>Doctors</p>
                </div>
              </div>
              <div className="col-4">
                <div
                  className="stats-box text-center p-2 p-md-3"
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    borderRadius: "12px",
                    backdropFilter: "blur(6px)",
                    color: "white",
                  }}
                >
                  <h5 className="fw-bold mb-0" style={{ fontSize: 'clamp(1rem, 4vw, 1.5rem)' }}>4.8/5</h5>
                  <p className="mb-0 small" style={{ fontSize: 'clamp(0.7rem, 2vw, 0.9rem)' }}>Rating</p>
                </div>
              </div>
            </div>

            {/* Buttons - Stack on mobile */}
            <div className="d-flex flex-wrap gap-2" data-aos="fade-up" data-aos-delay="300">
              <a
                href="/book-now"
                className="btn btn-warning text-dark fw-bold"
                style={{ 
                  padding: '0.6rem 1.5rem',
                  fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                  whiteSpace: 'nowrap'
                }}
              >
                Book Consultation Now
              </a>
              <a
                href="#"
                className="btn btn-outline-light"
                style={{ 
                  padding: '0.6rem 1.5rem',
                  fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                  whiteSpace: 'nowrap'
                }}
              >
                Watch Demo
              </a>
            </div>
          </div>

          <div className="col-md-5" data-aos="fade-left">
            <div
              className="doctor-card"
              style={{
                background: "rgba(255,255,255,0.05)",
                padding: "10px",
                borderRadius: "20px",
                backdropFilter: "blur(6px)",
                height: "auto", // Changed from fixed height
                maxHeight: "400px", // Added max height
                aspectRatio: "1/1", // Maintain square aspect ratio
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1659353887019-b142198f2668?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Doctor"
                style={{ 
                  borderRadius: "15px",
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  maxHeight: "380px",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Add these styles to your component */}
      <style jsx>{`
        .hero-section {
          overflow-x: hidden;
        }
        
        @media (max-width: 768px) {
          .hero-section {
            padding: 40px 0;
          }
          
          .doctor-card {
            margin-top: 30px;
            max-height: 300px;
          }
          
          .tag-box {
            font-size: 11px !important;
            padding: 6px 12px !important;
          }
        }
        
        @media (max-width: 576px) {
          .hero-section {
            padding: 30px 0;
          }
          
          .stats-box {
            padding: 10px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;