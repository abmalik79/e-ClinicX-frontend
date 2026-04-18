import React, { useEffect, useState } from 'react';
import Layout from '../Components/Layout';
import { useSearchParams, useNavigate } from 'react-router-dom';

const AppointmentSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);

  const appointmentId = searchParams.get('appointmentId');

  useEffect(() => {
    if (!appointmentId) {
      navigate('/');
      return;
    }

    // Try to get appointment data from localStorage (saved before payment)
    const loadAppointmentData = () => {
      try {
        const lastAppointment = localStorage.getItem('lastAppointment');
        if (lastAppointment) {
          const savedData = JSON.parse(lastAppointment);
          if (savedData.appointmentId === appointmentId) {
            setAppointment(savedData);
          }
        }
      } catch (error) {
        console.error('Error loading appointment from localStorage:', error);
      } finally {
        setLoading(false);
      }
    };

    loadAppointmentData();
  }, [appointmentId, navigate]);

  const formatDate = (dateString) => {
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const getConsultationIcon = (type) => {
    switch(type?.toLowerCase()) {
      case 'video consultation':
        return 'bi-camera-video';
      case 'clinic visit':
        return 'bi-hospital';
      case 'home visit':
        return 'bi-house';
      default:
        return 'bi-chat';
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="container py-5 text-center">
          <div className="spinner-border text-success" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Loading your appointment details...</p>
        </div>
      </Layout>
    );
  }

  // Even without localStorage data, show a basic success page
  return (
    <Layout>
      {/* Success Header */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%)' }}>
        <div className="container py-4">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <div className="mb-4">
                <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex p-4">
                  <i className="bi bi-check-circle-fill text-success" style={{ fontSize: '4rem' }}></i>
                </div>
              </div>
              <h1 className="display-5 fw-bold mb-3" style={{ color: '#1a1a2e' }}>
                Appointment Confirmed!
              </h1>
              <p className="lead mb-0" style={{ color: '#555' }}>
                Your appointment has been successfully scheduled.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment Details */}
      <section className="py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              {/* Main Card */}
              <div className="card border-0 shadow-lg mb-4">
                <div className="card-body p-4 p-lg-5">
                  {/* Status Tracking */}
                  <div className="d-flex justify-content-between mb-5 position-relative">
                    {[
                      { icon: 'bi-calendar-check', label: 'Booked' },
                      { icon: 'bi-credit-card', label: 'Paid' },
                      { icon: 'bi-check-circle', label: 'Confirmed' },
                      { icon: 'bi-camera-video', label: 'Ready' },
                      { icon: 'bi-star', label: 'Completed' }
                    ].map((step, index) => (
                      <div key={step.label} className="text-center" style={{ flex: 1, zIndex: 2 }}>
                        <div className={`rounded-circle d-flex align-items-center justify-content-center mx-auto mb-2 
                          ${index <= 2 ? 'bg-success text-white' : 'bg-light text-muted'}`}
                          style={{ width: '45px', height: '45px' }}>
                          <i className={`bi ${step.icon}`}></i>
                        </div>
                        <small className={`fw-bold ${index <= 2 ? 'text-success' : 'text-muted'}`}>
                          {step.label}
                        </small>
                      </div>
                    ))}
                    {/* Progress Line */}
                    <div className="position-absolute top-0 start-0 mt-3" style={{ width: '100%', zIndex: 1 }}>
                      <div className="progress" style={{ height: '3px' }}>
                        <div className="progress-bar bg-success" style={{ width: '60%' }}></div>
                      </div>
                    </div>
                  </div>

                  {/* Appointment Info */}
                  <div className="text-center mb-4">
                    <h4 className="fw-bold">Appointment #{appointmentId}</h4>
                    <p className="text-muted">Your appointment has been confirmed</p>
                  </div>

                  {/* Show saved appointment details if available */}
                  {appointment ? (
                    <>
                      {/* Status Badges */}
                      <div className="row g-3 mb-4">
                        <div className="col-md-6">
                          <div className="bg-light p-3 rounded-3">
                            <div className="d-flex justify-content-between align-items-center">
                              <span className="text-muted">Appointment Status:</span>
                              <span className="badge bg-success bg-opacity-10 text-success px-3 py-2">
                                <i className="bi bi-check-circle-fill me-1"></i>
                                CONFIRMED
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="bg-light p-3 rounded-3">
                            <div className="d-flex justify-content-between align-items-center">
                              <span className="text-muted">Payment Status:</span>
                              <span className="badge bg-success text-white px-3 py-2">
                                <i className="bi bi-lock-fill me-1"></i>
                                PAID
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Doctor & Patient Info */}
                      <div className="row g-4 mb-4">
                        <div className="col-md-6">
                          <div className="bg-light p-4 rounded-4 h-100">
                            <h6 className="fw-bold mb-3">
                              <i className="bi bi-person-badge text-success me-2"></i>
                              Doctor Details
                            </h6>
                            <p className="mb-2 fw-medium">{appointment.doctor}</p>
                            <p className="mb-2 text-muted">{appointment.doctorType}</p>
                            <p className="mb-0">
                              <span className="badge bg-info bg-opacity-10 text-info">
                                <i className={`bi ${getConsultationIcon(appointment.consultationType)} me-1`}></i>
                                {appointment.consultationType}
                              </span>
                            </p>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="bg-light p-4 rounded-4 h-100">
                            <h6 className="fw-bold mb-3">
                              <i className="bi bi-person text-success me-2"></i>
                              Patient Details
                            </h6>
                            <p className="mb-2 fw-medium">{appointment.name}</p>
                            <p className="mb-2 text-muted">
                              <i className="bi bi-envelope me-2"></i>
                              {appointment.email}
                            </p>
                            <p className="mb-0 text-muted">
                              <i className="bi bi-telephone me-2"></i>
                              {appointment.phone}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Date & Time Card */}
                      <div className="bg-light p-4 rounded-4 mb-4">
                        <div className="row align-items-center">
                          <div className="col-md-6">
                            <div className="d-flex align-items-center mb-3 mb-md-0">
                              <div className="bg-success bg-opacity-10 rounded-circle p-3 me-3">
                                <i className="bi bi-calendar text-success fs-4"></i>
                              </div>
                              <div>
                                <small className="text-muted d-block">Appointment Date</small>
                                <strong className="fs-5">{formatDate(appointment.date)}</strong>
                              </div>
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="d-flex align-items-center">
                              <div className="bg-success bg-opacity-10 rounded-circle p-3 me-3">
                                <i className="bi bi-clock text-success fs-4"></i>
                              </div>
                              <div>
                                <small className="text-muted d-block">Appointment Time</small>
                                <strong className="fs-5">{appointment.time}</strong>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Symptoms */}
                      {appointment.symptoms && (
                        <div className="bg-light p-4 rounded-4 mb-4">
                          <h6 className="fw-bold mb-2">
                            <i className="bi bi-chat-left-text text-success me-2"></i>
                            Symptoms / Reason
                          </h6>
                          <p className="text-muted mb-0">{appointment.symptoms}</p>
                        </div>
                      )}

                      {/* Price Summary */}
                      <div className="bg-light p-4 rounded-4 mb-4">
                        <h6 className="fw-bold mb-3">
                          <i className="bi bi-credit-card text-success me-2"></i>
                          Payment Summary
                        </h6>
                        <div className="d-flex justify-content-between mb-2">
                          <span>Consultation Fee</span>
                          <span className="fw-bold">Rs. {appointment.price}</span>
                        </div>
                        <hr />
                        <div className="d-flex justify-content-between">
                          <span className="fw-bold">Total Paid</span>
                          <span className="fw-bold text-success fs-5">Rs. {appointment.price}</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    /* Simple confirmation when no details available */
                    <div className="text-center py-4">
                      <p className="text-muted">Details have been sent to your email.</p>
                      <p className="text-muted">Please Login 5 minutes before and join the vedio room for consultation </p>
                    </div>
                  )}

                  {/* Meeting Info for Video Consultation */}
                  {appointment?.consultationType?.toLowerCase().includes('video') && (
                    <div className="text-center p-4 bg-success bg-opacity-10 rounded-4 mb-4">
                      <i className="bi bi-camera-video text-success fs-2"></i>
                      <h6 className="fw-bold mt-2 mb-1">Video Consultation</h6>
                      <p className="text-success mb-0">
                        Meeting link will be sent to your email 30 minutes before the appointment
                      </p>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="text-center mt-5">
                    <div className="d-flex justify-content-center gap-3 flex-wrap">
                      <button 
                        className="btn btn-outline-success btn-lg px-5 py-3"
                        onClick={() => navigate('/book-now')}
                      >
                        <i className="bi bi-plus-circle me-2"></i>
                        Book Another
                      </button>
                      <button 
                        className="btn btn-success btn-lg px-5 py-3"
                        onClick={() => navigate('/patient-dashboard')}
                      >
                        <i className="bi bi-calendar-check me-2"></i>
                        My Appointments
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="row g-3">
                {[
                  { icon: 'bi-shield-check', title: 'Secure Payment', desc: 'Your payment is secure' },
                  { icon: 'bi-clock-history', title: 'Instant Confirmation', desc: 'Booking confirmed instantly' },
                  { icon: 'bi-headset', title: '24/7 Support', desc: 'We\'re here to help' }
                ].map((badge, index) => (
                  <div className="col-md-4" key={index}>
                    <div className="bg-white p-3 rounded-3 text-center shadow-sm">
                      <i className={`bi ${badge.icon} text-success fs-3`}></i>
                      <h6 className="fw-bold mt-2 mb-0">{badge.title}</h6>
                      <small className="text-muted">{badge.desc}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AppointmentSuccess;