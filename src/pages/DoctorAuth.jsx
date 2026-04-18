import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../Components/AuthLayout';
import { useAuth } from '../context/AuthContext';

const DoctorAuth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const { 
    login, 
    registerDoctor, 
    loading, 
    error, 
    successMessage,
    clearError, 
    clearSuccessMessage 
  } = useAuth();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    specialization: '',
    qualification: '',
    experienceYears: '',
    clinicAddress: '',
    consultationFee: '',
    availableSlots: '',
    phone: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [localSuccessMessage, setLocalSuccessMessage] = useState('');

  const specializations = [
    'General Physician', 'Cardiologist', 'Dermatologist', 'Pediatrician',
    'Gynecologist', 'Neurologist', 'Orthopedic', 'Psychiatrist',
    'Dentist', 'ENT Specialist', 'Ophthalmologist'
  ];

  const qualifications = ['MBBS', 'FCPS', 'MRCP', 'FRCS', 'MD', 'MS', 'DNB'];

  // Clear messages when switching between login/register
  useEffect(() => {
    if (error) clearError();
    if (successMessage) clearSuccessMessage();
    setLocalSuccessMessage('');
  }, [isLogin]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
    if (error) clearError();
    if (successMessage) clearSuccessMessage();
    if (localSuccessMessage) setLocalSuccessMessage('');
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';

    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Minimum 6 characters';

    if (!isLogin) {
      if (!formData.fullName) newErrors.fullName = 'Full name required';
      if (!formData.specialization) newErrors.specialization = 'Select specialization';
      if (!formData.qualification) newErrors.qualification = 'Select qualification';
      if (!formData.experienceYears) newErrors.experienceYears = 'Experience required';
      if (!formData.clinicAddress) newErrors.clinicAddress = 'Clinic address required';
      if (!formData.consultationFee) newErrors.consultationFee = 'Consultation fee required';
      if (!formData.phone) newErrors.phone = 'Phone number required';
      else if (!/^03\d{9}$/.test(formData.phone)) newErrors.phone = 'Valid Pakistani number required';
      if (!formData.confirmPassword) newErrors.confirmPassword = 'Confirm password';
      else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Clear previous messages
    clearError();
    clearSuccessMessage();
    setLocalSuccessMessage('');

    if (isLogin) {
      // Handle Login
      const result = await login(formData.email, formData.password);
      
      if (result.success) {
        // Check user role and redirect to appropriate dashboard
        if (result.user && result.user.role === 'doctor') {
          navigate('/doctor-dashboard');
        } else {
          // If role not specified, still redirect to doctor dashboard
          navigate('/doctor-dashboard');
        }
      }
    } else {
      // Handle Doctor Registration
      const doctorData = {
        email: formData.email,
        password: formData.password,
        fullName: formData.fullName,
        specialization: formData.specialization,
        qualification: formData.qualification,
        experienceYears: parseInt(formData.experienceYears),
        clinicAddress: formData.clinicAddress,
        consultationFee: parseInt(formData.consultationFee),
        availableSlots: formData.availableSlots ? formData.availableSlots.split(',').filter(slot => slot.trim()) : [],
        phone: formData.phone
      };
      
      const result = await registerDoctor(doctorData);
      
      if (result.success) {
        const successMsg = result.message || 'Registration successful! You can now login.';
        setLocalSuccessMessage(successMsg);
        
        // Reset form and switch to login after 2 seconds
        setTimeout(() => {
          setFormData({
            email: '',
            password: '',
            fullName: '',
            specialization: '',
            qualification: '',
            experienceYears: '',
            clinicAddress: '',
            consultationFee: '',
            availableSlots: '',
            phone: '',
            confirmPassword: '',
          });
          setIsLogin(true);
          setLocalSuccessMessage('');
        }, 2000);
      }
    }
  };

  // Determine which success message to display
  const displaySuccessMessage = successMessage || localSuccessMessage;

  return (
    <AuthLayout 
      title={isLogin ? "Doctor Login" : "Doctor Registration"}
      subtitle={isLogin 
        ? "Access your dashboard, manage appointments, and connect with patients." 
        : "Join Pakistan's largest telemedicine network. Expand your practice digitally."}
    >
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card border-0 shadow-lg">
            <div className="card-body p-4 p-lg-5">
              
              {/* Display Success Message */}
              {displaySuccessMessage && (
                <div className="alert alert-success alert-dismissible fade show" role="alert">
                  <i className="bi bi-check-circle me-2"></i>
                  {displaySuccessMessage}
                  <button 
                    type="button" 
                    className="btn-close" 
                    onClick={() => {
                      if (successMessage) clearSuccessMessage();
                      setLocalSuccessMessage('');
                    }}
                  ></button>
                </div>
              )}
              
              {/* Display Error Message */}
              {error && (
                <div className="alert alert-danger alert-dismissible fade show" role="alert">
                  <i className="bi bi-exclamation-triangle me-2"></i>
                  {error}
                  <button 
                    type="button" 
                    className="btn-close" 
                    onClick={clearError}
                  ></button>
                </div>
              )}

              {/* Toggle Switch */}
              <div className="text-center mb-4">
                <div className="btn-group btn-group-lg" role="group">
                  <button
                    type="button"
                    className={`btn ${isLogin ? 'btn-success' : 'btn-outline-success'} px-4 py-2`}
                    onClick={() => setIsLogin(true)}
                    disabled={loading}
                  >
                    <i className="bi bi-box-arrow-in-right me-2"></i>
                    Doctor Login
                  </button>
                  <button
                    type="button"
                    className={`btn ${!isLogin ? 'btn-success' : 'btn-outline-success'} px-4 py-2`}
                    onClick={() => setIsLogin(false)}
                    disabled={loading}
                  >
                    <i className="bi bi-person-plus me-2"></i>
                    Doctor Sign Up
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="row">
                  {/* Left Column */}
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label className="form-label fw-semibold">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        placeholder="doctor@hospital.com"
                        value={formData.email}
                        onChange={handleChange}
                        disabled={loading}
                        required
                      />
                      {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>

                    <div className="mb-3">
                      <label className="form-label fw-semibold">Password</label>
                      <input
                        type="password"
                        name="password"
                        className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={handleChange}
                        disabled={loading}
                        required
                        minLength="6"
                      />
                      {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                      {isLogin && (
                        <div className="text-end mt-2">
                          <Link to="/forgot-password" className="text-success text-decoration-none small">
                            Forgot Password?
                          </Link>
                        </div>
                      )}
                    </div>

                    {!isLogin && (
                      <>
                        <div className="mb-3">
                          <label className="form-label fw-semibold">Full Name</label>
                          <input
                            type="text"
                            name="fullName"
                            className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
                            placeholder="Dr. Full Name"
                            value={formData.fullName}
                            onChange={handleChange}
                            disabled={loading}
                            required
                            minLength="3"
                          />
                          {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
                        </div>

                        <div className="mb-3">
                          <label className="form-label fw-semibold">Phone Number</label>
                          <div className="input-group">
                            <span className="input-group-text">+92</span>
                            <input
                              type="tel"
                              name="phone"
                              className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                              placeholder="3XXXXXXXXXX"
                              value={formData.phone}
                              onChange={handleChange}
                              disabled={loading}
                              required
                              pattern="03[0-9]{9}"
                            />
                          </div>
                          {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                          <small className="text-muted">Format: 03XXXXXXXXX</small>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Right Column - Signup Only */}
                  {!isLogin && (
                    <div className="col-lg-6">
                      <div className="mb-3">
                        <label className="form-label fw-semibold">Specialization</label>
                        <select
                          name="specialization"
                          className={`form-select ${errors.specialization ? 'is-invalid' : ''}`}
                          value={formData.specialization}
                          onChange={handleChange}
                          disabled={loading}
                          required
                        >
                          <option value="">Select Specialization</option>
                          {specializations.map(spec => (
                            <option key={spec} value={spec}>{spec}</option>
                          ))}
                        </select>
                        {errors.specialization && <div className="invalid-feedback">{errors.specialization}</div>}
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-semibold">Qualification</label>
                        <select
                          name="qualification"
                          className={`form-select ${errors.qualification ? 'is-invalid' : ''}`}
                          value={formData.qualification}
                          onChange={handleChange}
                          disabled={loading}
                          required
                        >
                          <option value="">Select Qualification</option>
                          {qualifications.map(qual => (
                            <option key={qual} value={qual}>{qual}</option>
                          ))}
                        </select>
                        {errors.qualification && <div className="invalid-feedback">{errors.qualification}</div>}
                      </div>

                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <label className="form-label fw-semibold">Experience (Years)</label>
                          <input
                            type="number"
                            name="experienceYears"
                            className={`form-control ${errors.experienceYears ? 'is-invalid' : ''}`}
                            placeholder="5"
                            value={formData.experienceYears}
                            onChange={handleChange}
                            disabled={loading}
                            required
                            min="0"
                            max="50"
                          />
                          {errors.experienceYears && <div className="invalid-feedback">{errors.experienceYears}</div>}
                        </div>
                        <div className="col-md-6 mb-3">
                          <label className="form-label fw-semibold">Fee (PKR)</label>
                          <div className="input-group">
                            <span className="input-group-text">₹</span>
                            <input
                              type="number"
                              name="consultationFee"
                              className={`form-control ${errors.consultationFee ? 'is-invalid' : ''}`}
                              placeholder="1500"
                              value={formData.consultationFee}
                              onChange={handleChange}
                              disabled={loading}
                              required
                              min="0"
                            />
                          </div>
                          {errors.consultationFee && <div className="invalid-feedback">{errors.consultationFee}</div>}
                        </div>
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-semibold">Confirm Password</label>
                        <input
                          type="password"
                          name="confirmPassword"
                          className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                          placeholder="••••••••"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          disabled={loading}
                          required
                          minLength="6"
                        />
                        {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
                      </div>
                    </div>
                  )}
                </div>

                {/* Clinic Address - Signup Only */}
                {!isLogin && (
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Clinic Address</label>
                    <textarea
                      name="clinicAddress"
                      className={`form-control ${errors.clinicAddress ? 'is-invalid' : ''}`}
                      placeholder="Full clinic address with city"
                      rows="2"
                      value={formData.clinicAddress}
                      onChange={handleChange}
                      disabled={loading}
                      required
                    ></textarea>
                    {errors.clinicAddress && <div className="invalid-feedback">{errors.clinicAddress}</div>}
                  </div>
                )}

                {/* Available Slots - Signup Only */}
                {!isLogin && (
                  <div className="mb-4">
                    <label className="form-label fw-semibold">Available Time Slots</label>
                    <div className="row g-2">
                      {['9-10 AM', '10-11 AM', '11-12 PM', '2-3 PM', '3-4 PM', '4-5 PM', '5-6 PM', '6-7 PM'].map(slot => (
                        <div className="col-md-3 col-6" key={slot}>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              name="availableSlots"
                              value={slot}
                              id={`slot-${slot}`}
                              checked={formData.availableSlots.includes(slot)}
                              onChange={(e) => {
                                const currentSlots = formData.availableSlots ? formData.availableSlots.split(',').filter(s => s.trim()) : [];
                                if (e.target.checked) {
                                  currentSlots.push(slot);
                                } else {
                                  const index = currentSlots.indexOf(slot);
                                  if (index > -1) currentSlots.splice(index, 1);
                                }
                                setFormData({ ...formData, availableSlots: currentSlots.join(',') });
                              }}
                              disabled={loading}
                            />
                            <label className="form-check-label small" htmlFor={`slot-${slot}`}>
                              {slot}
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>
                    <small className="text-muted">Select at least one time slot</small>
                  </div>
                )}

                {/* Terms - Signup Only */}
                {!isLogin && (
                  <div className="form-check mb-4">
                    <input 
                      className="form-check-input" 
                      type="checkbox" 
                      id="doctorTerms" 
                      required 
                      disabled={loading}
                    />
                    <label className="form-check-label small" htmlFor="doctorTerms">
                      I verify all information is accurate and agree to <Link to="/doctor-terms" className="text-success">Doctor Terms</Link>
                    </label>
                  </div>
                )}

                {/* Submit Button */}
                <div className="d-grid mb-3">
                  <button 
                    type="submit" 
                    className="btn btn-success btn-lg py-3 fw-bold"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        {isLogin ? 'Logging in...' : 'Registering...'}
                      </>
                    ) : (
                      <>
                        <i className={`bi ${isLogin ? 'bi-box-arrow-in-right' : 'bi-person-plus'} me-2`}></i>
                        {isLogin ? 'Login to Dashboard' : 'Submit Registration'}
                      </>
                    )}
                  </button>
                </div>

                {/* Switch Prompt */}
                <div className="text-center">
                  <p className="text-muted mb-0">
                    {isLogin ? "New to e-ClinicX as doctor?" : "Already have doctor account?"}
                    <button
                      type="button"
                      className="btn btn-link text-success text-decoration-none fw-semibold ms-1"
                      onClick={() => setIsLogin(!isLogin)}
                      disabled={loading}
                    >
                      {isLogin ? ' Register Here' : ' Login Here'}
                    </button>
                  </p>
                </div>
              </form>
            </div>
          </div>

          {/* Benefits */}
          {!isLogin && (
            <div className="row mt-4 text-center">
              <div className="col-md-3 col-6 mb-3">
                <div className="bg-success bg-opacity-10 rounded p-3">
                  <i className="bi bi-people-fill text-success fs-4 d-block mb-2"></i>
                  <small className="fw-semibold">50K+ Patients</small>
                </div>
              </div>
              <div className="col-md-3 col-6 mb-3">
                <div className="bg-success bg-opacity-10 rounded p-3">
                  <i className="bi bi-cash-stack text-success fs-4 d-block mb-2"></i>
                  <small className="fw-semibold">Weekly Payments</small>
                </div>
              </div>
              <div className="col-md-3 col-6 mb-3">
                <div className="bg-success bg-opacity-10 rounded p-3">
                  <i className="bi bi-shield-check text-success fs-4 d-block mb-2"></i>
                  <small className="fw-semibold">HIPAA Compliant</small>
                </div>
              </div>
              <div className="col-md-3 col-6 mb-3">
                <div className="bg-success bg-opacity-10 rounded p-3">
                  <i className="bi bi-calendar-week text-success fs-4 d-block mb-2"></i>
                  <small className="fw-semibold">Flexible Schedule</small>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AuthLayout>
  );
};

export default DoctorAuth;