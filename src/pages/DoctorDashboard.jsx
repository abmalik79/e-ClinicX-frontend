import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Layout from '../Components/Layout';

const DoctorDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  
  // Mock data for appointments
  const [appointments, setAppointments] = useState([
    { id: 1, patient: 'John Doe', date: '2024-12-15', time: '10:00 AM', type: 'Video Consultation', status: 'Confirmed' },
    { id: 2, patient: 'Sarah Smith', date: '2024-12-16', time: '11:30 AM', type: 'Clinic Visit', status: 'Confirmed' },
    { id: 3, patient: 'Ali Khan', date: '2024-12-17', time: '2:00 PM', type: 'Follow-up', status: 'Pending' },
    { id: 4, patient: 'Fatima Ahmed', date: '2024-12-14', time: '3:30 PM', type: 'Video Consultation', status: 'Completed' },
  ]);
  
  // Mock patients
  const [patients, setPatients] = useState([
    { id: 1, name: 'John Doe', lastVisit: '2024-12-10', nextAppointment: '2024-12-15' },
    { id: 2, name: 'Sarah Smith', lastVisit: '2024-12-05', nextAppointment: '2024-12-16' },
    { id: 3, name: 'Ali Khan', lastVisit: '2024-11-30', nextAppointment: '2024-12-17' },
    { id: 4, name: 'Fatima Ahmed', lastVisit: '2024-12-01', nextAppointment: '-' },
  ]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) {
    return (
      <Layout>
        <div className="container py-5 text-center">
          <h2>Please login to access dashboard</h2>
          <Link to="/doctor-login" className="btn btn-success mt-3">
            Go to Login
          </Link>
        </div>
      </Layout>
    );
  }

  // Calculate statistics
  const todayAppointments = appointments.filter(a => a.date === '2024-12-15');
  const pendingAppointments = appointments.filter(a => a.status === 'Pending');
  const totalPatients = patients.length;

  return (
    <Layout>
      {/* Dashboard Header */}
      <div className="dashboard-header py-4" style={{ background: 'linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%)' }}>
        <div className="container">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 className="display-6 fw-bold mb-2">Doctor Dashboard</h1>
              <p className="lead mb-0">Welcome, Dr. {user.fullName || user.email}</p>
              <p className="text-muted mb-0">{user.specialization || 'Medical Professional'}</p>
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
        {/* Quick Stats */}
        <div className="row g-4 mb-4">
          <div className="col-md-3 col-6">
            <div className="card border-0 shadow-sm text-center p-3">
              <h3 className="fw-bold text-success">{todayAppointments.length}</h3>
              <p className="text-muted mb-0">Today's Appointments</p>
            </div>
          </div>
          <div className="col-md-3 col-6">
            <div className="card border-0 shadow-sm text-center p-3">
              <h3 className="fw-bold text-success">{totalPatients}</h3>
              <p className="text-muted mb-0">Total Patients</p>
            </div>
          </div>
          <div className="col-md-3 col-6">
            <div className="card border-0 shadow-sm text-center p-3">
              <h3 className="fw-bold text-success">{pendingAppointments.length}</h3>
              <p className="text-muted mb-0">Pending</p>
            </div>
          </div>
          <div className="col-md-3 col-6">
            <div className="card border-0 shadow-sm text-center p-3">
              <h3 className="fw-bold text-success">4.9</h3>
              <p className="text-muted mb-0">Avg. Rating</p>
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="mb-4">
          <div className="d-flex flex-wrap gap-2">
            <button 
              className={`btn ${activeTab === 'overview' ? 'btn-success' : 'btn-outline-success'}`}
              onClick={() => setActiveTab('overview')}
            >
              <i className="bi bi-speedometer2 me-2"></i>
              Overview
            </button>
            <button 
              className={`btn ${activeTab === 'appointments' ? 'btn-success' : 'btn-outline-success'}`}
              onClick={() => setActiveTab('appointments')}
            >
              <i className="bi bi-calendar-check me-2"></i>
              Appointments
            </button>
            <button 
              className={`btn ${activeTab === 'patients' ? 'btn-success' : 'btn-outline-success'}`}
              onClick={() => setActiveTab('patients')}
            >
              <i className="bi bi-people me-2"></i>
              Patients
            </button>
            <button 
              className={`btn ${activeTab === 'profile' ? 'btn-success' : 'btn-outline-success'}`}
              onClick={() => setActiveTab('profile')}
            >
              <i className="bi bi-person-circle me-2"></i>
              Profile
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="card border-0 shadow-lg">
          <div className="card-body p-4">
            
            {activeTab === 'overview' && (
              <div>
                <h4 className="fw-bold mb-4">Practice Overview</h4>
                
                {/* Today's Schedule */}
                <div className="mb-5">
                  <h5 className="fw-bold mb-3">Today's Schedule ({todayAppointments.length} appointments)</h5>
                  <div className="table-responsive">
                    <table className="table table-hover">
                      <thead>
                        <tr>
                          <th>Time</th>
                          <th>Patient</th>
                          <th>Type</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {todayAppointments.map(appointment => (
                          <tr key={appointment.id}>
                            <td>{appointment.time}</td>
                            <td>{appointment.patient}</td>
                            <td>{appointment.type}</td>
                            <td>
                              <span className={`badge ${appointment.status === 'Confirmed' ? 'bg-success' : 'bg-warning'}`}>
                                {appointment.status}
                              </span>
                            </td>
                            <td>
                              <button className="btn btn-sm btn-outline-success">
                                Start Consultation
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Recent Patients */}
                <div>
                  <h5 className="fw-bold mb-3">Recent Patients</h5>
                  <div className="row g-3">
                    {patients.slice(0, 3).map(patient => (
                      <div className="col-md-4" key={patient.id}>
                        <div className="card border h-100">
                          <div className="card-body">
                            <h6 className="fw-bold">{patient.name}</h6>
                            <p className="text-muted small mb-2">Last Visit: {patient.lastVisit}</p>
                            <p className="text-muted small mb-3">Next Appointment: {patient.nextAppointment}</p>
                            <button className="btn btn-sm btn-outline-success w-100">
                              <i className="bi bi-file-medical me-2"></i>
                              View Records
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'appointments' && (
              <div>
                <h4 className="fw-bold mb-4">Appointment Management</h4>
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Patient</th>
                        <th>Date & Time</th>
                        <th>Type</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {appointments.map(appointment => (
                        <tr key={appointment.id}>
                          <td>#{appointment.id}</td>
                          <td>{appointment.patient}</td>
                          <td>{appointment.date} at {appointment.time}</td>
                          <td>{appointment.type}</td>
                          <td>
                            <span className={`badge ${
                              appointment.status === 'Confirmed' ? 'bg-success' :
                              appointment.status === 'Pending' ? 'bg-warning' :
                              'bg-secondary'
                            }`}>
                              {appointment.status}
                            </span>
                          </td>
                          <td>
                            <div className="d-flex gap-2">
                              <button className="btn btn-sm btn-outline-success">
                                <i className="bi bi-check-circle"></i>
                              </button>
                              <button className="btn btn-sm btn-outline-warning">
                                <i className="bi bi-pencil"></i>
                              </button>
                              <button className="btn btn-sm btn-outline-danger">
                                <i className="bi bi-x-circle"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-4">
                  <button className="btn btn-success me-2">
                    <i className="bi bi-calendar-plus me-2"></i>
                    Add New Time Slot
                  </button>
                  <button className="btn btn-outline-success">
                    <i className="bi bi-download me-2"></i>
                    Export Schedule
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'patients' && (
              <div>
                <h4 className="fw-bold mb-4">Patient Management</h4>
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Last Visit</th>
                        <th>Next Appointment</th>
                        <th>Contact</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {patients.map(patient => (
                        <tr key={patient.id}>
                          <td>#{patient.id}</td>
                          <td>{patient.name}</td>
                          <td>{patient.lastVisit}</td>
                          <td>{patient.nextAppointment}</td>
                          <td>
                            <button className="btn btn-sm btn-outline-primary">
                              <i className="bi bi-chat"></i>
                            </button>
                          </td>
                          <td>
                            <div className="d-flex gap-2">
                              <button className="btn btn-sm btn-outline-success">
                                <i className="bi bi-file-medical"></i>
                              </button>
                              <button className="btn btn-sm btn-outline-info">
                                <i className="bi bi-calendar-plus"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-4">
                  <button className="btn btn-success">
                    <i className="bi bi-plus-circle me-2"></i>
                    Add New Patient
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div>
                <h4 className="fw-bold mb-4">Professional Profile</h4>
                <div className="row">
                  <div className="col-lg-4">
                    <div className="card border-0 shadow-sm">
                      <div className="card-body text-center">
                        <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                             style={{ width: '100px', height: '100px' }}>
                          <i className="bi bi-person-badge fs-1 text-success"></i>
                        </div>
                        <h5 className="fw-bold">Dr. {user.fullName || 'Doctor'}</h5>
                        <p className="text-success fw-semibold mb-2">{user.specialization || 'Medical Professional'}</p>
                        <p className="text-muted mb-2">{user.email}</p>
                        <p className="text-muted mb-0">{user.phone || 'No phone number'}</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-8">
                    <div className="card border-0 shadow-sm">
                      <div className="card-body">
                        <h5 className="fw-bold mb-3">Professional Information</h5>
                        <form>
                          <div className="row g-3">
                            <div className="col-md-6">
                              <label className="form-label">Full Name</label>
                              <input type="text" className="form-control" value={user.fullName || ''} readOnly />
                            </div>
                            <div className="col-md-6">
                              <label className="form-label">Email</label>
                              <input type="email" className="form-control" value={user.email} readOnly />
                            </div>
                            <div className="col-md-6">
                              <label className="form-label">Specialization</label>
                              <input type="text" className="form-control" value={user.specialization || ''} readOnly />
                            </div>
                            <div className="col-md-6">
                              <label className="form-label">Qualification</label>
                              <input type="text" className="form-control" value={user.qualification || ''} readOnly />
                            </div>
                            <div className="col-md-6">
                              <label className="form-label">Experience (Years)</label>
                              <input type="text" className="form-control" value={user.experienceYears || ''} readOnly />
                            </div>
                            <div className="col-md-6">
                              <label className="form-label">Consultation Fee</label>
                              <div className="input-group">
                                <span className="input-group-text">₹</span>
                                <input type="text" className="form-control" value={user.consultationFee || ''} readOnly />
                              </div>
                            </div>
                            <div className="col-12">
                              <label className="form-label">Clinic Address</label>
                              <textarea className="form-control" rows="2" value={user.clinicAddress || ''} readOnly></textarea>
                            </div>
                          </div>
                          <div className="mt-4">
                            <button type="button" className="btn btn-success me-2">
                              <i className="bi bi-pencil me-2"></i>
                              Edit Profile
                            </button>
                            <button type="button" className="btn btn-outline-success">
                              <i className="bi bi-bar-chart me-2"></i>
                              View Analytics
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="row mt-4">
          <div className="col-12">
            <h5 className="fw-bold mb-3">Quick Actions</h5>
            <div className="d-flex flex-wrap gap-3">
              <button className="btn btn-outline-success">
                <i className="bi bi-calendar-plus me-2"></i>
                Add Time Slot
              </button>
              <button className="btn btn-outline-success">
                <i className="bi bi-prescription me-2"></i>
                Write Prescription
              </button>
              <button className="btn btn-outline-success">
                <i className="bi bi-cash-stack me-2"></i>
                View Earnings
              </button>
              <button className="btn btn-outline-success">
                <i className="bi bi-graph-up me-2"></i>
                Analytics
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default DoctorDashboard;