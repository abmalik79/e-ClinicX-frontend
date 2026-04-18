import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Layout from '../Components/Layout';
import axios from 'axios';

const PatientDashboard = () => {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    upcoming: 0,
    completed: 0,
    cancelled: 0
  });

  // Fetch real appointments from backend
  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    fetchAppointments();
  }, [token]);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        'http://localhost:3002/auth/my-appointments',
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      console.log('Appointments response:', response.data);
      
      if (response.data.success) {
        const fetchedAppointments = response.data.appointments || [];
        setAppointments(fetchedAppointments);
        
        // Calculate stats
        const now = new Date();
        now.setHours(0, 0, 0, 0); // Normalize to start of day
        
        const upcoming = fetchedAppointments.filter(apt => {
          const aptDate = new Date(apt.date);
          aptDate.setHours(0, 0, 0, 0);
          return aptDate >= now && apt.status !== 'cancelled' && apt.status !== 'completed';
        }).length;
        
        const completed = fetchedAppointments.filter(apt => 
          apt.status === 'completed' || apt.status === 'confirmed'
        ).length;
        
        const cancelled = fetchedAppointments.filter(apt => 
          apt.status === 'cancelled'
        ).length;

        setStats({
          total: fetchedAppointments.length,
          upcoming,
          completed,
          cancelled
        });
      }
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelAppointment = async (appointmentId) => {
    console.log('Attempting to cancel appointment with ID:', appointmentId);
    
    if (!appointmentId) {
      alert('Invalid appointment ID');
      return;
    }

    if (!window.confirm('Are you sure you want to cancel this appointment?')) {
      return;
    }

    try {
      const response = await axios.put(
        `http://localhost:3002/auth/cancel-appointment/${appointmentId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.success) {
        // Refresh appointments list
        fetchAppointments();
        alert('Appointment cancelled successfully');
      }
    } catch (error) {
      console.error('Error cancelling appointment:', error);
      alert(error.response?.data?.message || 'Failed to cancel appointment. Please try again.');
    }
  };

  const handleJoinMeeting = (meetingRoom) => {
    if (meetingRoom) {
      window.open(`https://meet.jit.si/${meetingRoom}`, '_blank');
    }
  };

  const formatDate = (dateString) => {
    const options = { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const formatTime = (timeString) => {
    return timeString;
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      'confirmed': { class: 'bg-success', text: 'Confirmed' },
      'pending': { class: 'bg-warning', text: 'Pending' },
      'completed': { class: 'bg-info', text: 'Completed' },
      'cancelled': { class: 'bg-danger', text: 'Cancelled' },
      'paid': { class: 'bg-success', text: 'Paid' },
      'unpaid': { class: 'bg-warning', text: 'Unpaid' }
    };
    
    const statusInfo = statusMap[status?.toLowerCase()] || { class: 'bg-secondary', text: status };
    
    return (
      <span className={`badge ${statusInfo.class} bg-opacity-10 text-${statusInfo.class.replace('bg-', '')} px-2 px-md-3 py-2`}>
        {statusInfo.text}
      </span>
    );
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Get display name (prioritize fullName, then name, then email)
  const displayName = user?.fullName || user?.name || user?.email?.split('@')[0] || 'Patient';
  
  // Get phone number
  const displayPhone = user?.phone || 'Not provided';

  if (!user) {
    return (
      <Layout>
        <div className="container py-5 text-center">
          <h2>Please login to access dashboard</h2>
          <Link to="/login" className="btn btn-success mt-3">
            Go to Login
          </Link>
        </div>
      </Layout>
    );
  }

  if (loading) {
    return (
      <Layout>
        <div className="container py-5 text-center">
          <div className="spinner-border text-success" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading your dashboard...</p>
        </div>
      </Layout>
    );
  }

  // Separate appointments
  const now = new Date();
  now.setHours(0, 0, 0, 0);

  const upcomingAppointments = appointments.filter(apt => {
    if (apt.status === 'cancelled' || apt.status === 'completed') return false;
    const aptDate = new Date(apt.date);
    aptDate.setHours(0, 0, 0, 0);
    return aptDate >= now;
  });
  
  const pastAppointments = appointments.filter(apt => {
    if (apt.status === 'cancelled') return true; // Show cancelled in past
    const aptDate = new Date(apt.date);
    aptDate.setHours(0, 0, 0, 0);
    return aptDate < now || apt.status === 'completed';
  });

  return (
    <Layout>
      {/* Dashboard Header */}
      <div className="dashboard-header py-4" style={{ background: 'linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%)' }}>
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3">
            <div>
              <h1 className="display-6 fw-bold mb-2">Patient Dashboard</h1>
              <p className="lead mb-0">
                Welcome back, <span className="fw-bold text-success">{displayName}</span>
              </p>
            </div>
            <button onClick={handleLogout} className="btn btn-outline-danger">
              <i className="bi bi-box-arrow-right me-2"></i>
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="container py-4">
        {/* Quick Stats - Responsive grid */}
        <div className="row g-3 g-md-4 mb-4">
          <div className="col-6 col-md-3">
            <div className="card border-0 shadow-sm text-center p-3 p-md-4">
              <h3 className="fw-bold text-success mb-1">{stats.total}</h3>
              <p className="text-muted mb-0 small">Total</p>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="card border-0 shadow-sm text-center p-3 p-md-4">
              <h3 className="fw-bold text-success mb-1">{stats.upcoming}</h3>
              <p className="text-muted mb-0 small">Upcoming</p>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="card border-0 shadow-sm text-center p-3 p-md-4">
              <h3 className="fw-bold text-success mb-1">{stats.completed}</h3>
              <p className="text-muted mb-0 small">Completed</p>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="card border-0 shadow-sm text-center p-3 p-md-4">
              <h3 className="fw-bold text-success mb-1">{stats.cancelled}</h3>
              <p className="text-muted mb-0 small">Cancelled</p>
            </div>
          </div>
        </div>

        {/* Tabs Navigation - Responsive scrollable on mobile */}
        <div className="mb-4 overflow-auto">
          <div className="d-flex gap-2" style={{ minWidth: 'max-content' }}>
            <button 
              className={`btn ${activeTab === 'overview' ? 'btn-success' : 'btn-outline-success'}`}
              onClick={() => setActiveTab('overview')}
            >
              <i className="bi bi-speedometer2 me-2"></i>
              <span className="d-none d-sm-inline">Overview</span>
              <span className="d-sm-none">Home</span>
            </button>
            <button 
              className={`btn ${activeTab === 'appointments' ? 'btn-success' : 'btn-outline-success'}`}
              onClick={() => setActiveTab('appointments')}
            >
              <i className="bi bi-calendar-check me-2"></i>
              <span className="d-none d-sm-inline">Appointments</span>
              <span className="d-sm-none">Bookings</span>
            </button>
            <button 
              className={`btn ${activeTab === 'prescriptions' ? 'btn-success' : 'btn-outline-success'}`}
              onClick={() => setActiveTab('prescriptions')}
            >
              <i className="bi bi-file-text me-2"></i>
              <span className="d-none d-sm-inline">Prescriptions</span>
              <span className="d-sm-none">Rx</span>
            </button>
            <button 
              className={`btn ${activeTab === 'profile' ? 'btn-success' : 'btn-outline-success'}`}
              onClick={() => setActiveTab('profile')}
            >
              <i className="bi bi-person-circle me-2"></i>
              <span className="d-none d-sm-inline">Profile</span>
              <span className="d-sm-none">Me</span>
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="card border-0 shadow-lg">
          <div className="card-body p-3 p-md-4 p-lg-5">
            
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div>
                <h4 className="fw-bold mb-4">Dashboard Overview</h4>
                
                {/* Upcoming Appointments */}
                <div className="mb-5">
                  <h5 className="fw-bold mb-3">Upcoming Appointments</h5>
                  {upcomingAppointments.length > 0 ? (
                    <div className="table-responsive">
                      <table className="table table-hover align-middle">
                        <thead className="d-none d-md-table-header-group">
                          <tr>
                            <th>Doctor</th>
                            <th>Date & Time</th>
                            <th>Type</th>
                            <th>Status</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {upcomingAppointments.slice(0, 3).map(appointment => (
                            <tr key={appointment._id || appointment.id}>
                              {/* Mobile view - card style */}
                              <td colSpan="5" className="d-md-none p-0 border-0">
                                <div className="card border-0 shadow-sm mb-3">
                                  <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-start mb-2">
                                      <div>
                                        <strong>{appointment.doctor}</strong>
                                        <br />
                                        <small className="text-muted">{appointment.doctorType}</small>
                                      </div>
                                      {getStatusBadge(appointment.status)}
                                    </div>
                                    <p className="mb-2">
                                      <i className="bi bi-calendar me-2"></i>
                                      {formatDate(appointment.date)} at {appointment.time}
                                    </p>
                                    <p className="mb-3">
                                      <span className="badge bg-info bg-opacity-10 text-info">
                                        <i className={`bi ${
                                          appointment.consultationType?.toLowerCase().includes('video') 
                                            ? 'bi-camera-video' 
                                            : 'bi-hospital'
                                        } me-1`}></i>
                                        {appointment.consultationType}
                                      </span>
                                    </p>
                                    <button 
                                      className="btn btn-sm btn-outline-success w-100"
                                      onClick={() => setActiveTab('appointments')}
                                    >
                                      View Details
                                    </button>
                                  </div>
                                </div>
                              </td>
                              
                              {/* Desktop view - table row */}
                              <td className="d-none d-md-table-cell">
                                <div>
                                  <strong>{appointment.doctor}</strong>
                                  <br />
                                  <small className="text-muted">{appointment.doctorType}</small>
                                </div>
                              </td>
                              <td className="d-none d-md-table-cell">
                                {formatDate(appointment.date)} at {appointment.time}
                              </td>
                              <td className="d-none d-md-table-cell">
                                <span className="badge bg-info bg-opacity-10 text-info">
                                  <i className={`bi ${
                                    appointment.consultationType?.toLowerCase().includes('video') 
                                      ? 'bi-camera-video' 
                                      : 'bi-hospital'
                                  } me-1`}></i>
                                  {appointment.consultationType}
                                </span>
                              </td>
                              <td className="d-none d-md-table-cell">{getStatusBadge(appointment.status)}</td>
                              <td className="d-none d-md-table-cell">
                                <button 
                                  className="btn btn-sm btn-outline-success"
                                  onClick={() => setActiveTab('appointments')}
                                >
                                  View
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-muted">No upcoming appointments.</p>
                  )}
                  
                  <Link to="/book-now" className="btn btn-success mt-3">
                    <i className="bi bi-plus-circle me-2"></i>
                    Book New Appointment
                  </Link>
                </div>

                {/* Past Appointments */}
                <div>
                  <h5 className="fw-bold mb-3">Past Appointments</h5>
                  {pastAppointments.length > 0 ? (
                    <div className="row g-3">
                      {pastAppointments.slice(0, 3).map(appointment => (
                        <div className="col-md-4" key={appointment._id || appointment.id}>
                          <div className="card border h-100">
                            <div className="card-body">
                              <h6 className="fw-bold">{appointment.doctor}</h6>
                              <p className="text-muted small mb-2">{appointment.doctorType}</p>
                              <p className="text-muted small mb-2">
                                <i className="bi bi-calendar me-1"></i>
                                {formatDate(appointment.date)} at {appointment.time}
                              </p>
                              <div className="d-flex justify-content-between align-items-center">
                                {getStatusBadge(appointment.status)}
                                <small className="fw-bold text-success">Rs. {appointment.price}</small>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted">No past appointments found.</p>
                  )}
                </div>
              </div>
            )}

            {/* APPOINTMENTS TAB */}
            {activeTab === 'appointments' && (
              <div>
                <h4 className="fw-bold mb-4">My Appointments</h4>
                
                {/* Upcoming Appointments */}
                <div className="mb-5">
                  <h5 className="fw-bold mb-3">Upcoming Appointments</h5>
                  {upcomingAppointments.length > 0 ? (
                    <div className="table-responsive">
                      <table className="table table-hover align-middle">
                        <thead className="d-none d-lg-table-header-group">
                          <tr>
                            <th>Appointment ID</th>
                            <th>Doctor</th>
                            <th>Date & Time</th>
                            <th>Type</th>
                            <th>Status</th>
                            <th>Payment</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {upcomingAppointments.map(appointment => (
                            <tr key={appointment._id || appointment.id}>
                              {/* Mobile/Tablet view */}
                              <td colSpan="7" className="d-lg-none p-0 border-0">
                                <div className="card border-0 shadow-sm mb-3">
                                  <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-start mb-2">
                                      <div>
                                        <strong>{appointment.doctor}</strong>
                                        <br />
                                        <small className="text-muted">{appointment.doctorType}</small>
                                      </div>
                                      {getStatusBadge(appointment.status)}
                                    </div>
                                    
                                    <p className="mb-2">
                                      <i className="bi bi-calendar me-2"></i>
                                      {formatDate(appointment.date)} at {appointment.time}
                                    </p>
                                    
                                    <div className="d-flex flex-wrap gap-2 mb-2">
                                      <span className="badge bg-info bg-opacity-10 text-info">
                                        <i className={`bi ${
                                          appointment.consultationType?.toLowerCase().includes('video') 
                                            ? 'bi-camera-video' 
                                            : 'bi-hospital'
                                        } me-1`}></i>
                                        {appointment.consultationType}
                                      </span>
                                      <span className="badge bg-success bg-opacity-10 text-success">
                                        Rs. {appointment.price}
                                      </span>
                                    </div>
                                    
                                    <p className="small mb-2">
                                      <span className="text-muted">ID: </span>
                                      <span className="fw-bold">{appointment.id || appointment.appointmentId}</span>
                                    </p>
                                    
                                    <div className="d-flex gap-2 mt-3">
                                      <button 
                                        className="btn btn-sm btn-outline-success flex-grow-1"
                                        onClick={() => {/* View details modal */}}
                                      >
                                        <i className="bi bi-eye me-1"></i>
                                        Details
                                      </button>
                                      
                                      {appointment.consultationType?.toLowerCase().includes('video') && 
                                       appointment.status === 'confirmed' && (
                                        <button 
                                          className="btn btn-sm btn-outline-primary"
                                          onClick={() => handleJoinMeeting(appointment.meetingRoom)}
                                        >
                                          <i className="bi bi-camera-video"></i>
                                        </button>
                                      )}
                                      
                                      {appointment.status === 'pending' && (
                                        <button 
                                          className="btn btn-sm btn-outline-danger"
                                          onClick={() => handleCancelAppointment(appointment.id || appointment.appointmentId)}
                                        >
                                          <i className="bi bi-x-circle"></i>
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </td>
                              
                              {/* Desktop view */}
                              <td className="d-none d-lg-table-cell">
                                <small className="fw-bold">{appointment.id || appointment.appointmentId}</small>
                              </td>
                              <td className="d-none d-lg-table-cell">
                                <strong>{appointment.doctor}</strong>
                                <br />
                                <small className="text-muted">{appointment.doctorType}</small>
                              </td>
                              <td className="d-none d-lg-table-cell">
                                {formatDate(appointment.date)}
                                <br />
                                <small className="text-muted">{appointment.time}</small>
                              </td>
                              <td className="d-none d-lg-table-cell">
                                <span className="badge bg-info bg-opacity-10 text-info">
                                  <i className={`bi ${
                                    appointment.consultationType?.toLowerCase().includes('video') 
                                      ? 'bi-camera-video' 
                                      : 'bi-hospital'
                                  } me-1`}></i>
                                  {appointment.consultationType}
                                </span>
                              </td>
                              <td className="d-none d-lg-table-cell">{getStatusBadge(appointment.status)}</td>
                              <td className="d-none d-lg-table-cell">{getStatusBadge(appointment.paymentStatus)}</td>
                              <td className="d-none d-lg-table-cell">
                                <div className="d-flex gap-2">
                                  <button 
                                    className="btn btn-sm btn-outline-success"
                                    title="View Details"
                                    onClick={() => {/* View details modal */}}
                                  >
                                    <i className="bi bi-eye"></i>
                                  </button>
                                  
                                  {appointment.consultationType?.toLowerCase().includes('video') && 
                                   appointment.status === 'confirmed' && (
                                    <button 
                                      className="btn btn-sm btn-outline-primary"
                                      title="Join Video Call"
                                      onClick={() => handleJoinMeeting(appointment.meetingRoom)}
                                    >
                                      <i className="bi bi-camera-video"></i>
                                    </button>
                                  )}
                                  
                                  {appointment.status === 'pending' && (
                                    <button 
                                      className="btn btn-sm btn-outline-danger"
                                      title="Cancel Appointment"
                                      onClick={() => handleCancelAppointment(appointment.id || appointment.appointmentId)}
                                    >
                                      <i className="bi bi-x-circle"></i>
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-muted">No upcoming appointments.</p>
                  )}
                </div>

                {/* Past Appointments */}
                <div>
                  <h5 className="fw-bold mb-3">Past Appointments</h5>
                  {pastAppointments.length > 0 ? (
                    <div className="table-responsive">
                      <table className="table table-hover align-middle">
                        <thead className="d-none d-md-table-header-group">
                          <tr>
                            <th>Doctor</th>
                            <th>Date & Time</th>
                            <th>Type</th>
                            <th>Status</th>
                            <th>Amount</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {pastAppointments.map(appointment => (
                            <tr key={appointment._id || appointment.id}>
                              {/* Mobile view */}
                              <td colSpan="6" className="d-md-none p-0 border-0">
                                <div className="card border-0 shadow-sm mb-3">
                                  <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-start mb-2">
                                      <div>
                                        <strong>{appointment.doctor}</strong>
                                        <br />
                                        <small className="text-muted">{appointment.doctorType}</small>
                                      </div>
                                      {getStatusBadge(appointment.status)}
                                    </div>
                                    <p className="mb-2">
                                      <i className="bi bi-calendar me-2"></i>
                                      {formatDate(appointment.date)} at {appointment.time}
                                    </p>
                                    <p className="mb-2">
                                      <span className="fw-bold text-success">Rs. {appointment.price}</span>
                                    </p>
                                    <button className="btn btn-sm btn-outline-success w-100">
                                      <i className="bi bi-arrow-repeat me-1"></i>
                                      Rebook
                                    </button>
                                  </div>
                                </div>
                              </td>
                              
                              {/* Desktop view */}
                              <td className="d-none d-md-table-cell">{appointment.doctor}</td>
                              <td className="d-none d-md-table-cell">{formatDate(appointment.date)} at {appointment.time}</td>
                              <td className="d-none d-md-table-cell">{appointment.consultationType}</td>
                              <td className="d-none d-md-table-cell">{getStatusBadge(appointment.status)}</td>
                              <td className="d-none d-md-table-cell fw-bold">Rs. {appointment.price}</td>
                              <td className="d-none d-md-table-cell">
                                <button className="btn btn-sm btn-outline-success">
                                  <i className="bi bi-arrow-repeat me-1"></i>
                                  Rebook
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-muted">No past appointments found.</p>
                  )}
                </div>

                <div className="text-center mt-4">
                  <Link to="/book-now" className="btn btn-success btn-lg">
                    <i className="bi bi-calendar-plus me-2"></i>
                    Book New Appointment
                  </Link>
                </div>
              </div>
            )}

            {/* PRESCRIPTIONS TAB */}
            {activeTab === 'prescriptions' && (
              <div>
                <h4 className="fw-bold mb-4">My Prescriptions</h4>
                <div className="text-center py-5">
                  <i className="bi bi-file-text display-1 text-muted"></i>
                  <p className="mt-3">Prescriptions will appear here after your appointments.</p>
                  <Link to="/e-pharmacy" className="btn btn-success">
                    <i className="bi bi-capsule me-2"></i>
                    Order Medicines
                  </Link>
                </div>
              </div>
            )}

            {/* PROFILE TAB */}
            {activeTab === 'profile' && (
              <div>
                <h4 className="fw-bold mb-4">My Profile</h4>
                <div className="row g-4">
                  <div className="col-lg-4">
                    <div className="card border-0 shadow-sm">
                      <div className="card-body text-center p-4">
                        <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                             style={{ width: '100px', height: '100px' }}>
                          <i className="bi bi-person fs-1 text-success"></i>
                        </div>
                        <h5 className="fw-bold mb-1">{displayName}</h5>
                        <p className="text-muted mb-2">{user?.email}</p>
                        <p className="text-muted mb-0">
                          <i className="bi bi-telephone me-1"></i>
                          {displayPhone}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-8">
                    <div className="card border-0 shadow-sm">
                      <div className="card-body p-4">
                        <h5 className="fw-bold mb-3">Personal Information</h5>
                        <div className="row g-3">
                          <div className="col-md-6">
                            <label className="form-label text-muted small">Full Name</label>
                            <p className="fw-bold border-bottom pb-2">{displayName}</p>
                          </div>
                          <div className="col-md-6">
                            <label className="form-label text-muted small">Email Address</label>
                            <p className="fw-bold border-bottom pb-2">{user?.email}</p>
                          </div>
                          <div className="col-md-6">
                            <label className="form-label text-muted small">Phone Number</label>
                            <p className="fw-bold border-bottom pb-2">{displayPhone}</p>
                          </div>
                          <div className="col-md-6">
                            <label className="form-label text-muted small">Member Since</label>
                            <p className="fw-bold border-bottom pb-2">
                              {new Date(user?.createdAt || Date.now()).toLocaleDateString('en-US', { 
                                month: 'long', 
                                year: 'numeric' 
                              })}
                            </p>
                          </div>
                        </div>
                        <div className="mt-4 d-flex flex-wrap gap-2">
                          <button type="button" className="btn btn-success">
                            <i className="bi bi-pencil me-2"></i>
                            Edit Profile
                          </button>
                          <button type="button" className="btn btn-outline-success">
                            <i className="bi bi-key me-2"></i>
                            Change Password
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions - Responsive */}
        <div className="row mt-4">
          <div className="col-12">
            <h5 className="fw-bold mb-3">Quick Actions</h5>
            <div className="d-flex flex-wrap gap-2 gap-md-3">
              <Link to="/find-doctors" className="btn btn-outline-success">
                <i className="bi bi-search me-2"></i>
                <span className="d-none d-sm-inline">Find Doctors</span>
                <span className="d-sm-none">Doctors</span>
              </Link>
              <Link to="/book-now" className="btn btn-outline-success">
                <i className="bi bi-calendar-plus me-2"></i>
                <span className="d-none d-sm-inline">Book Appointment</span>
                <span className="d-sm-none">Book</span>
              </Link>
              <Link to="/e-pharmacy" className="btn btn-outline-success">
                <i className="bi bi-capsule me-2"></i>
                <span className="d-none d-sm-inline">Order Medicines</span>
                <span className="d-sm-none">Pharmacy</span>
              </Link>
              <Link to="/my-appointments" className="btn btn-outline-success">
                <i className="bi bi-calendar-check me-2"></i>
                <span className="d-none d-sm-inline">My Appointments</span>
                <span className="d-sm-none">Appts</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PatientDashboard;