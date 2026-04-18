import React, { useState, useEffect } from 'react';
import Layout from '../Components/Layout';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

const BookNow = () => {
  const { token, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [step, setStep] = useState(1); // 1: Booking, 2: Checkout, 3: Success
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [bookingDetails, setBookingDetails] = useState(null);

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    doctorType: '',
    doctor: '',
    consultationType: '',
    price: '',
    date: '',
    time: '',
    symptoms: '',
    appointmentId: ''
  });

  const consultationTypes = [
    { type: 'Video Consultation', price: 1200, duration: '15-30 min', icon: 'bi-camera-video' },
    { type: 'Clinic Visit', price: 1500, duration: '30-45 min', icon: 'bi-hospital' },
    { type: 'Home Visit', price: 2500, duration: '45-60 min', icon: 'bi-house' },
    { type: 'Second Opinion', price: 1000, duration: '30-60 min', icon: 'bi-chat-left-text' },
  ];

  const doctors = [
    { name: 'Dr. Ahmed Raza', },
    { name: 'Dr. Sarah Khan',  },
    { name: 'Dr. Ali Hassan', },
    { name: 'Dr. Fatima Noor', },
    { name: 'Dr. Usman Malik',},
    { name: 'Dr. Zainab Sheikh',},
  ];

  // Load preselected doctor data from FindDoctors page
  useEffect(() => {
    if (location.state?.preselectedDoctor) {
      const { name, specialty, fee, consultationType } = location.state.preselectedDoctor;
      setFormData(prev => ({
        ...prev,
        doctor: name || '',
        doctorType: specialty || '',
        price: fee || '',
        consultationType: consultationType || ''
      }));
      
      // Show a success message that doctor is preselected
      setErrorMessage(''); // Clear any errors
      // Optional: Show a small notification
      console.log('Doctor preselected:', name);
    }
  }, [location.state]);

  // Check if returning from Stripe payment
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const appointmentId = queryParams.get('appointmentId');
    
    if (appointmentId && location.pathname.includes('/payment-success')) {
      fetchBookingDetails(appointmentId);
      setStep(3);
      // Clean up URL without page reload
      navigate('/booknow', { replace: true });
    }
  }, [location, navigate]);

  const fetchBookingDetails = async (appointmentId) => {
    try {
      const response = await axios.get(
        `http://localhost:3002/auth/appointment/${appointmentId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setBookingDetails(response.data.appointment);
    } catch (err) {
      console.error('Error fetching booking details:', err);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    if (!token) {
      setErrorMessage('You must be logged in to book an appointment.');
      setLoading(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    try {
      const response = await axios.post(
        'http://localhost:3002/auth/bookappointment',
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.success) {
        setBookingDetails(response.data.booking);
        setFormData({ ...formData, appointmentId: response.data.booking.id });
        setStep(2);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Booking failed. Try again.';
      setErrorMessage(msg);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setLoading(false);
    }
  };

  // In handleProceedToPayment function
const handleProceedToPayment = async () => {
  setLoading(true);
  setErrorMessage('');

  try {
    const response = await axios.post(
      'http://localhost:3002/auth/create-checkout-session',
      { appointmentId: formData.appointmentId },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log('Checkout session response:', response.data);

    if (response.data.url) {
      // Redirect to Stripe (not open in new tab)
      console.log('Redirecting to Stripe URL:', response.data.url);
      window.location.href = response.data.url;
    }
  } catch (err) {
    console.error('Payment error:', err);
    
    if (err.response?.data?.message === "Payment has already been completed for this appointment") {
      setErrorMessage('This appointment has already been paid for.');
    } else {
      const msg = err.response?.data?.message || 'Payment failed. Please try again.';
      setErrorMessage(msg);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } finally {
    setLoading(false);
  }
};

  const handleBackToBooking = () => {
    setStep(1);
    setErrorMessage('');
  };

  const handleNewBooking = () => {
    setStep(1);
    setBookingDetails(null);
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      phone: '',
      doctorType: '',
      doctor: '',
      consultationType: '',
      price: '',
      date: '',
      time: '',
      symptoms: '',
      appointmentId: ''
    });
  };

  // Format date nicely
  const formatDate = (dateString) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Progress Steps Component
  const ProgressSteps = () => (
    <div className="d-flex justify-content-between mb-5 position-relative">
      <div className={`text-center ${step >= 1 ? 'text-success' : 'text-muted'}`} style={{ zIndex: 2 }}>
        <div className={`rounded-circle d-flex align-items-center justify-content-center mx-auto mb-2 
          ${step >= 1 ? 'bg-success text-white' : 'bg-light'}`}
          style={{ width: '45px', height: '45px', fontSize: '1.2rem' }}>
          <i className="bi bi-calendar-check"></i>
        </div>
        <small className="fw-bold">Booking</small>
      </div>
      
      <div className="flex-grow-1 mx-2 mt-3 position-relative">
        <div className="progress" style={{ height: '3px', backgroundColor: '#e9ecef' }}>
          <div className="progress-bar bg-success" style={{ width: step >= 2 ? '100%' : '0%' }}></div>
        </div>
      </div>
      
      <div className={`text-center ${step >= 2 ? 'text-success' : 'text-muted'}`} style={{ zIndex: 2 }}>
        <div className={`rounded-circle d-flex align-items-center justify-content-center mx-auto mb-2 
          ${step >= 2 ? 'bg-success text-white' : 'bg-light'}`}
          style={{ width: '45px', height: '45px', fontSize: '1.2rem' }}>
          <i className="bi bi-cart"></i>
        </div>
        <small className="fw-bold">Checkout</small>
      </div>
      
      <div className="flex-grow-1 mx-2 mt-3 position-relative">
        <div className="progress" style={{ height: '3px', backgroundColor: '#e9ecef' }}>
          <div className="progress-bar bg-success" style={{ width: step >= 3 ? '100%' : '0%' }}></div>
        </div>
      </div>
      
      <div className={`text-center ${step >= 3 ? 'text-success' : 'text-muted'}`} style={{ zIndex: 2 }}>
        <div className={`rounded-circle d-flex align-items-center justify-content-center mx-auto mb-2 
          ${step >= 3 ? 'bg-success text-white' : 'bg-light'}`}
          style={{ width: '45px', height: '45px', fontSize: '1.2rem' }}>
          <i className="bi bi-check-lg"></i>
        </div>
        <small className="fw-bold">Confirmed</small>
      </div>
    </div>
  );

  // Professional Success Page Component
  const SuccessPage = () => (
    <div className="card border-0 shadow-lg mb-4">
      <div className="card-body p-4 p-lg-5">
        {/* Success Header with Animation */}
        <div className="text-center mb-5">
          <div className="success-animation mb-4">
            <div className="checkmark-circle">
              <div className="background-circle"></div>
              <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
                <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
              </svg>
            </div>
          </div>
          
          <h2 className="display-5 fw-bold mb-3" style={{ color: '#1a1a2e' }}>
            Booking Confirmed! 
            <span style={{ color: '#4da32b' }}> 🎉</span>
          </h2>
          <p className="lead text-muted mb-0">
            Your appointment has been successfully scheduled
          </p>
        </div>

        {bookingDetails && (
          <>
            {/* Appointment Details Card */}
            <div className="row justify-content-center mb-5">
              <div className="col-lg-10">
                <div className="bg-light p-4 p-lg-5 rounded-4">
                  <div className="d-flex align-items-center mb-4 pb-2 border-bottom">
                    <div className="bg-success bg-opacity-10 rounded-circle p-3 me-3">
                      <i className="bi bi-calendar-check text-success" style={{ fontSize: '1.5rem' }}></i>
                    </div>
                    <div>
                      <h4 className="fw-bold mb-1">Appointment Details</h4>
                      <p className="text-muted mb-0">Reference ID: <span className="fw-bold text-success">{bookingDetails.id}</span></p>
                    </div>
                  </div>

                  <div className="row g-4">
                    <div className="col-md-6">
                      <div className="d-flex">
                        <i className="bi bi-person text-success me-3" style={{ fontSize: '1.2rem' }}></i>
                        <div>
                          <small className="text-muted d-block">Patient Name</small>
                          <strong className="fs-6">{bookingDetails.name}</strong>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <div className="d-flex">
                        <i className="bi bi-envelope text-success me-3" style={{ fontSize: '1.2rem' }}></i>
                        <div>
                          <small className="text-muted d-block">Email</small>
                          <strong className="fs-6">{bookingDetails.email}</strong>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <div className="d-flex">
                        <i className="bi bi-telephone text-success me-3" style={{ fontSize: '1.2rem' }}></i>
                        <div>
                          <small className="text-muted d-block">Phone</small>
                          <strong className="fs-6">{bookingDetails.phone}</strong>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <div className="d-flex">
                        <i className="bi bi-stethoscope text-success me-3" style={{ fontSize: '1.2rem' }}></i>
                        <div>
                          <small className="text-muted d-block">Doctor</small>
                          <strong className="fs-6">{bookingDetails.doctor}</strong>
                          <small className="text-muted d-block">{bookingDetails.doctorType}</small>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <div className="d-flex">
                        <i className="bi bi-camera-video text-success me-3" style={{ fontSize: '1.2rem' }}></i>
                        <div>
                          <small className="text-muted d-block">Consultation Type</small>
                          <strong className="fs-6">{bookingDetails.consultationType}</strong>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <div className="d-flex">
                        <i className="bi bi-calendar text-success me-3" style={{ fontSize: '1.2rem' }}></i>
                        <div>
                          <small className="text-muted d-block">Date & Time</small>
                          <strong className="fs-6">{formatDate(bookingDetails.date)}</strong>
                          <small className="text-success d-block">at {bookingDetails.time}</small>
                        </div>
                      </div>
                    </div>
                  </div>

                  {bookingDetails.symptoms && (
                    <div className="mt-4 pt-3 border-top">
                      <div className="d-flex">
                        <i className="bi bi-chat-left-text text-success me-3" style={{ fontSize: '1.2rem' }}></i>
                        <div>
                          <small className="text-muted d-block">Symptoms / Reason</small>
                          <p className="mb-0">{bookingDetails.symptoms}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Payment Summary */}
                  <div className="mt-4 pt-3 border-top">
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="d-flex align-items-center">
                        <i className="bi bi-credit-card text-success me-2"></i>
                        <span>Payment Status</span>
                      </div>
                      <div>
                        <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 rounded-pill">
                          <i className="bi bi-check-circle-fill me-1"></i>
                          Paid
                        </span>
                      </div>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mt-2">
                      <span className="text-muted">Total Amount</span>
                      <span className="fw-bold fs-5 text-success">Rs. {bookingDetails.price}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Next Steps */}
            <div className="row g-4 mb-5">
              <div className="col-md-4">
                <div className="text-center p-3">
                  <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
                    <i className="bi bi-envelope text-success" style={{ fontSize: '1.5rem' }}></i>
                  </div>
                  <h6 className="fw-bold mb-2">Email Confirmation</h6>
                  <p className="small text-muted mb-0">
                    A confirmation email has been sent to your inbox with all details
                  </p>
                </div>
              </div>
              
              <div className="col-md-4">
                <div className="text-center p-3">
                  <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
                    <i className="bi bi-bell text-success" style={{ fontSize: '1.5rem' }}></i>
                  </div>
                  <h6 className="fw-bold mb-2">Reminder</h6>
                  <p className="small text-muted mb-0">
                    You'll receive a reminder 2 hours before your appointment
                  </p>
                </div>
              </div>
              
              <div className="col-md-4">
                <div className="text-center p-3">
                  <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
                    <i className="bi bi-camera-video text-success" style={{ fontSize: '1.5rem' }}></i>
                  </div>
                  <h6 className="fw-bold mb-2">Video Consultation</h6>
                  <p className="small text-muted mb-0">
                    For video consults, the meeting link will be sent before the session
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="text-center">
              <div className="d-flex justify-content-center gap-3">
                <button 
                  onClick={handleNewBooking}
                  className="btn btn-outline-success btn-lg px-5 py-3"
                >
                  <i className="bi bi-plus-circle me-2"></i>
                  Book Another Appointment
                </button>
                
                <button 
                  onClick={() => navigate('/my-appointments')}
                  className="btn btn-success btn-lg px-5 py-3"
                >
                  <i className="bi bi-calendar-check me-2"></i>
                  View My Appointments
                </button>
              </div>
              
              <p className="text-muted mt-4 mb-0">
                <i className="bi bi-question-circle me-1"></i>
                Need help? <a href="/contact" className="text-success text-decoration-none">Contact Support</a>
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );

  return (
    <Layout>
      {/* Hero Section - Dynamic based on step */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%)' }}>
        <div className="container py-4">
          <div className="row text-center">
            <div className="col-lg-8 mx-auto">
              <h1 className="display-4 fw-bold mb-4" style={{ color: '#1a1a2e' }}>
                {step === 1 && 'Book Your Appointment'}
                {step === 2 && 'Review & Checkout'}
                {step === 3 && 'Booking Confirmed!'}
              </h1>
              <p className="lead mb-4" style={{ color: '#555' }}>
                {step === 1 && 'Schedule your consultation in less than 2 minutes.'}
                {step === 2 && 'Please review your booking details before payment.'}
                {step === 3 && 'Your appointment has been successfully scheduled.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-5">
        <div className="container">
          {/* Progress Steps - Hide on success page if you want cleaner look */}
          {step !== 3 && <ProgressSteps />}
          
          {errorMessage && (
            <div className="alert alert-danger alert-dismissible fade show mb-4" role="alert">
              <i className="bi bi-exclamation-triangle-fill me-2"></i>
              {errorMessage}
              <button type="button" className="btn-close" onClick={() => setErrorMessage('')}></button>
            </div>
          )}

          {/* Show preselected doctor notification */}
          {location.state?.preselectedDoctor && step === 1 && (
            <div className="alert alert-success alert-dismissible fade show mb-4" role="alert">
              <i className="bi bi-info-circle-fill me-2"></i>
              Doctor <strong>{location.state.preselectedDoctor.name}</strong> has been preselected for you. Please complete the booking form.
              <button type="button" className="btn-close" onClick={() => {
                // Clear the location state
                window.history.replaceState({}, document.title);
              }}></button>
            </div>
          )}

          <div className="row">
            <div className={step === 3 ? "col-lg-12" : "col-lg-8"}>
              {/* Step 1: Booking Form */}
              {step === 1 && (
                <div className="card border-0 shadow-lg mb-4">
                  <div className="card-body p-4 p-lg-5">
                    <form onSubmit={handleBookingSubmit}>
                      <h3 className="fw-bold mb-4">Appointment Details</h3>
                      <div className="row g-4">
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            <i className="bi bi-person me-2"></i>Full Name
                          </label>
                          <input
                            type="text"
                            name="name"
                            className="form-control form-control-lg"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            style={{ borderColor: '#4da32b' }}
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            <i className="bi bi-envelope me-2"></i>Email Address
                          </label>
                          <input
                            type="email"
                            name="email"
                            className="form-control form-control-lg"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            style={{ borderColor: '#4da32b' }}
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            <i className="bi bi-telephone me-2"></i>Phone Number
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            className="form-control form-control-lg"
                            placeholder="03XX-XXXXXXX"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            style={{ borderColor: '#4da32b' }}
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            <i className="bi bi-stethoscope me-2"></i>Doctor Type
                          </label>
                          <select
                            name="doctorType"
                            className="form-select form-select-lg"
                            value={formData.doctorType}
                            onChange={handleChange}
                            required
                            style={{ borderColor: '#4da32b' }}
                          >
                            <option value="">Select Specialty</option>
                            <option value="General Physician">General Physician</option>
                            <option value="Cardiologist">Cardiologist</option>
                            <option value="Dermatologist">Dermatologist</option>
                            <option value="Pediatrician">Pediatrician</option>
                            <option value="Gynecologist">Gynecologist</option>
                            <option value="Orthopedic">Orthopedic</option>
                          </select>
                        </div>
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            <i className="bi bi-person-badge me-2"></i>Doctor
                          </label>
                          <select
                            name="doctor"
                            className="form-select form-select-lg"
                            value={formData.doctor}
                            onChange={handleChange}
                            required
                            style={{ borderColor: '#4da32b' }}
                          >
                            <option value="">Select Doctor</option>
                            {doctors.map((doc, idx) => (
                              <option key={idx} value={doc.name}>{doc.name}</option>
                            ))}
                          </select>
                        </div>
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            <i className="bi bi-camera-video me-2"></i>Consultation Type
                          </label>
                          <select
                            name="consultationType"
                            className="form-select form-select-lg"
                            value={formData.consultationType}
                            onChange={(e) => {
                              const selected = consultationTypes.find(ct => ct.type === e.target.value);
                              setFormData({
                                ...formData,
                                consultationType: e.target.value,
                                price: selected?.price || ''
                              });
                            }}
                            required
                            style={{ borderColor: '#4da32b' }}
                          >
                            <option value="">Select Consultation</option>
                            {consultationTypes.map((ct, idx) => (
                              <option key={idx} value={ct.type}>
                                {ct.type} - Rs.{ct.price}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            <i className="bi bi-calendar me-2"></i>Preferred Date
                          </label>
                          <input
                            type="date"
                            name="date"
                            className="form-control form-control-lg"
                            value={formData.date}
                            onChange={handleChange}
                            required
                            min={new Date().toISOString().split('T')[0]}
                            style={{ borderColor: '#4da32b' }}
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            <i className="bi bi-clock me-2"></i>Preferred Time
                          </label>
                          <select
                            name="time"
                            className="form-select form-select-lg"
                            value={formData.time}
                            onChange={handleChange}
                            required
                            style={{ borderColor: '#4da32b' }}
                          >
                            <option value="">Select Time Slot</option>
                            <option value="9:00 AM">9:00 AM - 10:00 AM</option>
                            <option value="10:00 AM">10:00 AM - 11:00 AM</option>
                            <option value="11:00 AM">11:00 AM - 12:00 PM</option>
                            <option value="2:00 PM">2:00 PM - 3:00 PM</option>
                            <option value="3:00 PM">3:00 PM - 4:00 PM</option>
                            <option value="4:00 PM">4:00 PM - 5:00 PM</option>
                          </select>
                        </div>
                        <div className="col-12">
                          <label className="form-label fw-semibold">
                            <i className="bi bi-chat-left-text me-2"></i>Symptoms / Reason
                          </label>
                          <textarea
                            name="symptoms"
                            className="form-control form-control-lg"
                            rows="3"
                            placeholder="Briefly describe your symptoms or reason for consultation"
                            value={formData.symptoms}
                            onChange={handleChange}
                            style={{ borderColor: '#4da32b' }}
                          ></textarea>
                        </div>
                        <div className="col-12">
                          <button 
                            type="submit" 
                            className="btn btn-success btn-lg w-100 py-3 fw-bold"
                            disabled={loading}
                          >
                            {loading ? (
                              <>
                                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                Processing...
                              </>
                            ) : (
                              <>
                                Review Booking <i className="bi bi-arrow-right ms-2"></i>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* Step 2: Checkout Page */}
              {step === 2 && bookingDetails && (
                <div className="card border-0 shadow-lg mb-4">
                  <div className="card-body p-4 p-lg-5">
                    <h3 className="fw-bold mb-4">Review Your Booking</h3>
                    
                    <div className="bg-light p-4 rounded-3 mb-4">
                      <h5 className="fw-bold mb-3">Appointment Summary</h5>
                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <small className="text-muted d-block">Doctor</small>
                          <strong>{bookingDetails.doctor}</strong>
                        </div>
                        <div className="col-md-6 mb-3">
                          <small className="text-muted d-block">Specialty</small>
                          <strong>{bookingDetails.doctorType}</strong>
                        </div>
                        <div className="col-md-6 mb-3">
                          <small className="text-muted d-block">Consultation Type</small>
                          <strong>{bookingDetails.consultationType}</strong>
                        </div>
                        <div className="col-md-6 mb-3">
                          <small className="text-muted d-block">Date & Time</small>
                          <strong>{formatDate(bookingDetails.date)} at {bookingDetails.time}</strong>
                        </div>
                        <div className="col-12 mb-3">
                          <small className="text-muted d-block">Patient Name</small>
                          <strong>{bookingDetails.name}</strong>
                        </div>
                      </div>
                    </div>

                    <div className="border rounded-3 p-4 mb-4">
                      <h5 className="fw-bold mb-3">Price Details</h5>
                      <div className="d-flex justify-content-between mb-2">
                        <span>Consultation Fee</span>
                        <span>Rs. {bookingDetails.price}</span>
                      </div>
                      <hr />
                      <div className="d-flex justify-content-between fw-bold fs-5">
                        <span>Total Amount</span>
                        <span className="text-success">Rs. {bookingDetails.price}</span>
                      </div>
                    </div>

                    <div className="d-flex gap-3">
                      <button 
                        onClick={handleBackToBooking}
                        className="btn btn-outline-secondary btn-lg flex-fill"
                        disabled={loading}
                      >
                        <i className="bi bi-arrow-left me-2"></i>
                        Back
                      </button>
                      <button 
                        onClick={handleProceedToPayment}
                        className="btn btn-success btn-lg flex-fill"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Processing...
                          </>
                        ) : (
                          <>
                            Proceed to Payment <i className="bi bi-lock-fill ms-2"></i>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="text-center mt-4">
                      <p className="text-muted small mb-0">
                        <i className="bi bi-shield-lock-fill text-success me-2"></i>
                        Secure payment powered by Stripe
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Professional Success Page */}
              {step === 3 && <SuccessPage />}
            </div>

            {/* Sidebar - Show only on steps 1 and 2 */}
            {step !== 3 && (
              <div className="col-lg-4">
                <div className="card border-0 shadow-sm mb-4">
                  <div className="card-body p-4">
                    <h5 className="fw-bold mb-3">Consultation Types</h5>
                    {consultationTypes.map((type, index) => (
                      <div key={index} className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom">
                        <div>
                          <i className={`bi ${type.icon} text-success me-2`}></i>
                          <span className="fw-medium">{type.type}</span>
                        </div>
                        <div className="text-end">
                          <div className="fw-bold">Rs.{type.price}</div>
                          <small className="text-muted">{type.duration}</small>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card border-0 shadow-sm">
                  <div className="card-body p-4">
                    <h5 className="fw-bold mb-3">Why Book With Us?</h5>
                    <ul className="list-unstyled">
                      <li className="mb-2 d-flex align-items-center">
                        <i className="bi bi-check-circle-fill text-success me-2"></i>
                        <span>Secure payment via Stripe</span>
                      </li>
                      <li className="mb-2 d-flex align-items-center">
                        <i className="bi bi-check-circle-fill text-success me-2"></i>
                        <span>Instant confirmation</span>
                      </li>
                      <li className="mb-2 d-flex align-items-center">
                        <i className="bi bi-check-circle-fill text-success me-2"></i>
                        <span>No hidden charges</span>
                      </li>
                      <li className="mb-2 d-flex align-items-center">
                        <i className="bi bi-check-circle-fill text-success me-2"></i>
                        <span>Cancel up to 2 hours before</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Add CSS for success animation */}
      <style jsx>{`
        .success-animation {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .checkmark-circle {
          width: 100px;
          height: 100px;
          position: relative;
          display: inline-block;
          vertical-align: top;
        }

        .background-circle {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          background: linear-gradient(135deg, #4da32b, #45a049);
          position: absolute;
          opacity: 0.1;
        }

        .checkmark {
          width: 100px;
          height: 100px;
          position: absolute;
          top: 0;
          left: 0;
        }

        .checkmark-circle {
          stroke: #4da32b;
          stroke-width: 2;
          stroke-dasharray: 166;
          stroke-dashoffset: 166;
          stroke-linecap: round;
          animation: stroke 0.6s cubic-bezier(0.65, 0, 0.45, 1) forwards;
        }

        .checkmark-check {
          transform-origin: 50% 50%;
          stroke-dasharray: 48;
          stroke-dashoffset: 48;
          stroke: #4da32b;
          stroke-width: 3;
          animation: stroke 0.3s cubic-bezier(0.65, 0, 0.45, 1) 0.4s forwards;
        }

        @keyframes stroke {
          100% {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </Layout>
  );
};

export default BookNow;