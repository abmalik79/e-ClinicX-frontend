import React, { useState } from 'react';
import Layout from '../Components/Layout';
import { useNavigate } from 'react-router-dom';

const FindDoctors = () => {
  const navigate = useNavigate();
  const [specialty, setSpecialty] = useState('');
  const [location, setLocation] = useState('');
  const [filterMessage, setFilterMessage] = useState('');
  const [activeFilter, setActiveFilter] = useState('');
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [searchPerformed, setSearchPerformed] = useState(false);

  const specialties = [
    'General Physician', 'Cardiologist', 'Dermatologist', 'Pediatrician',
    'Gynecologist', 'Neurologist', 'Orthopedic', 'Psychiatrist',
    'Dentist', 'ENT Specialist', 'Ophthalmologist'
  ];

  const allDoctors = [
    { id: 1, name: 'Dr. Ahmed Raza', specialty: 'Cardiologist', experience: '15+ years', rating: 4.9, available: 'Today', fee: 1500, gender: 'male', videoConsult: true, location: 'Karachi', hospital: 'Aga Khan Hospital', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face' },
    { id: 2, name: 'Dr. Sarah Khan', specialty: 'Pediatrician', experience: '12+ years', rating: 4.8, available: 'Tomorrow', fee: 1200, gender: 'female', videoConsult: true, location: 'Lahore', hospital: 'Shaukat Khanum', image: 'https://images.unsplash.com/photo-1594824434340-7e7dfc37cabb?w=200&h=200&fit=crop&crop=face' },
    { id: 3, name: 'Dr. Ali Hassan', specialty: 'General Physician', experience: '10+ years', rating: 4.7, available: 'Today', fee: 1000, gender: 'male', videoConsult: false, location: 'Islamabad', hospital: 'Shifa International', image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w-200&h=200&fit=crop&crop=face' },
    { id: 4, name: 'Dr. Fatima Noor', specialty: 'Gynecologist', experience: '18+ years', rating: 4.9, available: 'Today', fee: 2000, gender: 'female', videoConsult: true, location: 'Karachi', hospital: 'Liaquat National', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face' },
    { id: 5, name: 'Dr. Usman Malik', specialty: 'Orthopedic', experience: '20+ years', rating: 4.8, available: 'Tomorrow', fee: 1800, gender: 'male', videoConsult: true, location: 'Lahore', hospital: 'Hameed Latif', image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop&crop=face' },
    { id: 6, name: 'Dr. Zainab Sheikh', specialty: 'Dermatologist', experience: '8+ years', rating: 4.6, available: 'Today', fee: 1400, gender: 'female', videoConsult: true, location: 'Karachi', hospital: 'South City Hospital', image: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=200&h=200&fit=crop&crop=face' },
    { id: 7, name: 'Dr. Aamir Sohail', specialty: 'Cardiologist', experience: '12+ years', rating: 4.7, available: 'Today', fee: 1600, gender: 'male', videoConsult: true, location: 'Rawalpindi', hospital: 'Holy Family Hospital', image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop&crop=face' },
    { id: 8, name: 'Dr. Mariam Tariq', specialty: 'Pediatrician', experience: '9+ years', rating: 4.8, available: 'Today', fee: 1100, gender: 'female', videoConsult: false, location: 'Faisalabad', hospital: 'Allied Hospital', image: 'https://images.unsplash.com/photo-1594824434340-7e7dfc37cabb?w=200&h=200&fit=crop&crop=face' },
    { id: 9, name: 'Dr. Imran Khan', specialty: 'Neurologist', experience: '16+ years', rating: 4.9, available: 'Tomorrow', fee: 2200, gender: 'male', videoConsult: true, location: 'Islamabad', hospital: 'PIMS', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face' },
    { id: 10, name: 'Dr. Sana Mirza', specialty: 'Gynecologist', experience: '14+ years', rating: 4.8, available: 'Today', fee: 1900, gender: 'female', videoConsult: true, location: 'Lahore', hospital: 'Doctors Hospital', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face' },
    { id: 11, name: 'Dr. Faisal Qureshi', specialty: 'Dentist', experience: '7+ years', rating: 4.6, available: 'Today', fee: 800, gender: 'male', videoConsult: false, location: 'Karachi', hospital: 'Clifton Dental', image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w-200&h=200&fit=crop&crop=face' },
    { id: 12, name: 'Dr. Hina Tariq', specialty: 'ENT Specialist', experience: '11+ years', rating: 4.7, available: 'Tomorrow', fee: 1300, gender: 'female', videoConsult: true, location: 'Rawalpindi', hospital: 'Benazir Hospital', image: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=200&h=200&fit=crop&crop=face' },
  ];

  // Initial display - show all doctors
  const [displayDoctors, setDisplayDoctors] = useState(allDoctors);

  // Calculate filter counts based on current displayed doctors
  const filterCounts = {
    available: displayDoctors.filter(doc => doc.available === 'Today').length,
    video: displayDoctors.filter(doc => doc.videoConsult).length,
    female: displayDoctors.filter(doc => doc.gender === 'female').length,
    price: displayDoctors.filter(doc => doc.fee >= 1000 && doc.fee <= 1500).length,
    rating: displayDoctors.filter(doc => doc.rating >= 4.5).length
  };

  const quickFilters = [
    { id: 'available', label: 'Available Today', icon: 'bi-calendar-check' },
    { id: 'video', label: 'Video Consult', icon: 'bi-camera-video' },
    { id: 'female', label: 'Female Doctors', icon: 'bi-person-standing' },
    { id: 'price', label: 'Rs.1000-1500', icon: 'currency-rupee' },
    { id: 'rating', label: '4.5+ Rating', icon: 'bi-star-fill' }
  ];

  const handleSearch = () => {
    let results = allDoctors;
    
    // Filter by specialty
    if (specialty) {
      results = results.filter(doc => 
        doc.specialty.toLowerCase() === specialty.toLowerCase()
      );
    }
    
    // Filter by location
    if (location) {
      results = results.filter(doc => 
        doc.location.toLowerCase().includes(location.toLowerCase())
      );
    }
    
    setDisplayDoctors(results);
    setSearchPerformed(true);
    setActiveFilter('');
    
    // Show search results message
    if (results.length === 0) {
      setFilterMessage(`🔍 No doctors found ${specialty ? `for ${specialty}` : ''} ${location ? `in ${location}` : ''}`);
    } else {
      setFilterMessage(`🔍 Found ${results.length} doctor${results.length !== 1 ? 's' : ''} ${specialty ? `for ${specialty}` : ''} ${location ? `in ${location}` : ''}`);
      setTimeout(() => setFilterMessage(''), 4000);
    }
  };

  const handleFilterClick = (filterId, label) => {
    setActiveFilter(filterId);
    const count = filterCounts[filterId] || 0;
    setFilterMessage(`🔍 ${label}: ${count} doctor${count !== 1 ? 's' : ''} available in current results`);
    
    // Auto-hide message after 3 seconds
    setTimeout(() => {
      setFilterMessage('');
      setActiveFilter('');
    }, 3000);
  };

  const handleReset = () => {
    setSpecialty('');
    setLocation('');
    setDisplayDoctors(allDoctors);
    setSearchPerformed(false);
    setActiveFilter('');
    setFilterMessage('Showing all doctors');
    setTimeout(() => setFilterMessage(''), 3000);
  };

  const handleBookNow = (doctor) => {
    // Navigate to booknow page with doctor data
    navigate('/booknow', {
      state: {
        preselectedDoctor: {
          name: doctor.name,
          specialty: doctor.specialty,
          fee: doctor.fee,
          consultationType: doctor.videoConsult ? 'Video Consultation' : 'Clinic Visit'
        }
      }
    });
  };

  return (
    <Layout>
      {/* Hero Section - Shorter description */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%)' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8 mx-auto text-center">
              <h1 className="display-5 fw-bold mb-3" style={{ color: '#1a1a2e' }}>
                Find the <span style={{ color: '#4da32b' }}>Right Doctor</span>
              </h1>
              <p className="lead mb-0" style={{ color: '#555', maxWidth: '700px', margin: '0 auto' }}>
                Connect with certified specialists across Pakistan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section - Fixed positioning */}
      <section className="pb-5" style={{ marginTop: '-30px' }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="card shadow-lg border-0">
                <div className="card-body p-4">
                  <div className="row g-3">
                    <div className="col-md-5">
                      <select 
                        className="form-select"
                        value={specialty}
                        onChange={(e) => setSpecialty(e.target.value)}
                        style={{ borderColor: '#4da32b', height: '48px' }}
                      >
                        <option value="">Select Specialty</option>
                        {specialties.map((spec, index) => (
                          <option key={index} value={spec}>{spec}</option>
                        ))}
                      </select>
                    </div>
                    <div className="col-md-5">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="City (e.g., Karachi)"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        style={{ borderColor: '#4da32b', height: '48px' }}
                      />
                    </div>
                    <div className="col-md-2">
                      <div className="d-flex gap-2">
                        <button 
                          className="btn btn-success w-100"
                          style={{ height: '48px' }}
                          onClick={handleSearch}
                        >
                          <i className="bi bi-search me-2"></i>
                          Find
                        </button>
                        {(specialty || location || searchPerformed) && (
                          <button 
                            className="btn btn-outline-secondary"
                            style={{ width: '48px', height: '48px' }}
                            onClick={handleReset}
                            title="Reset search"
                          >
                            <i className="bi bi-arrow-counterclockwise"></i>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {/* Quick Filters */}
                  <div className="mt-4">
                    <div className="d-flex flex-wrap gap-2">
                      {quickFilters.map((filter) => (
                        <button
                          key={filter.id}
                          onClick={() => handleFilterClick(filter.id, filter.label)}
                          className={`btn ${
                            activeFilter === filter.id 
                              ? 'btn-success' 
                              : 'btn-outline-success'
                          } btn-sm`}
                          disabled={filterCounts[filter.id] === 0}
                        >
                          <i className={`bi ${filter.icon} me-1`}></i>
                          {filter.label}
                          <span className="badge bg-light text-success ms-1">
                            {filterCounts[filter.id]}
                          </span>
                        </button>
                      ))}
                    </div>
                    
                    {/* Filter Message */}
                    {filterMessage && (
                      <div className="alert alert-success mt-3 mb-0 py-2" role="alert">
                        <i className="bi bi-info-circle-fill me-2"></i>
                        <small>{filterMessage}</small>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Listing */}
      <section className="py-5">
        <div className="container">
          <div className="row mb-4">
            <div className="col-12">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h2 className="fw-bold h4 mb-1">Available Doctors</h2>
                  <p className="text-muted small mb-0">
                    {searchPerformed 
                      ? `${displayDoctors.length} doctor${displayDoctors.length !== 1 ? 's' : ''} found`
                      : `${allDoctors.length}+ certified doctors`
                    }
                  </p>
                </div>
                {searchPerformed && (
                  <button 
                    className="btn btn-link text-success p-0"
                    onClick={handleReset}
                  >
                    <i className="bi bi-arrow-left me-1"></i>
                    Show All
                  </button>
                )}
              </div>
            </div>
          </div>

          {displayDoctors.length > 0 ? (
            <div className="row g-4">
              {displayDoctors.map((doctor) => (
                <div className="col-lg-4 col-md-6" key={doctor.id}>
                  <div className="card h-100 border-0 shadow-sm hover-lift">
                    <div className="card-body p-3">
                      <div className="d-flex">
                        <img 
                          src={doctor.image} 
                          alt={doctor.name}
                          className="rounded-circle me-3"
                          style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                        />
                        <div className="flex-grow-1">
                          <h6 className="fw-bold mb-0">{doctor.name}</h6>
                          <p className="text-success small mb-1">{doctor.specialty}</p>
                          <div className="d-flex align-items-center">
                            <i className="bi bi-star-fill text-warning me-1 small"></i>
                            <span className="small fw-semibold">{doctor.rating}</span>
                            <span className="text-muted ms-2 small">({doctor.experience})</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-3">
                        <div className="d-flex justify-content-between small mb-1">
                          <span className="text-muted">Location:</span>
                          <span className="fw-medium">{doctor.location}</span>
                        </div>
                        <div className="d-flex justify-content-between small mb-1">
                          <span className="text-muted">Fee:</span>
                          <span className="fw-bold">Rs.{doctor.fee}</span>
                        </div>
                        <div className="d-flex justify-content-between small mb-2">
                          <span className="text-muted">Available:</span>
                          <span className={`badge ${
                            doctor.available === 'Today' ? 'bg-success' : 'bg-secondary'
                          } bg-opacity-10 text-success`}>
                            {doctor.available}
                          </span>
                        </div>
                      </div>

                      <button 
                        className="btn btn-success w-100 mt-2"
                        onClick={() => handleBookNow(doctor)}
                      >
                        <i className="bi bi-calendar-plus me-2"></i>
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-5">
              <i className="bi bi-emoji-frown display-4 text-muted"></i>
              <h5 className="mt-3">No Doctors Found</h5>
              <p className="text-muted small">Try adjusting your search criteria</p>
              <button 
                className="btn btn-success btn-sm"
                onClick={handleReset}
              >
                Reset Search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Features Section - Simplified */}
      <section className="py-4" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="row g-3">
            <div className="col-6 col-md-3">
              <div className="text-center">
                <i className="bi bi-shield-check text-success fs-4"></i>
                <h6 className="small fw-bold mt-2 mb-0">Verified</h6>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="text-center">
                <i className="bi bi-clock-history text-success fs-4"></i>
                <h6 className="small fw-bold mt-2 mb-0">24/7 Support</h6>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="text-center">
                <i className="bi bi-lock text-success fs-4"></i>
                <h6 className="small fw-bold mt-2 mb-0">Secure</h6>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="text-center">
                <i className="bi bi-currency-rupee text-success fs-4"></i>
                <h6 className="small fw-bold mt-2 mb-0">Affordable</h6>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default FindDoctors;