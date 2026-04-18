import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../Components/AuthLayout';
import { useAuth } from '../context/AuthContext';

const PatientAuth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const { 
    login, 
    registerPatient, 
    loading, 
    error, 
    successMessage, 
    clearError, 
    clearSuccessMessage 
  } = useAuth();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [localSuccessMessage, setLocalSuccessMessage] = useState('');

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

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!isLogin) {
      if (!formData.fullName) newErrors.fullName = 'Full name is required';
      if (!formData.phone) newErrors.phone = 'Phone number is required';
      else if (!/^03\d{9}$/.test(formData.phone)) {
        newErrors.phone = 'Enter valid Pakistani number (03XXXXXXXXX)';
      }
      if (!formData.confirmPassword) newErrors.confirmPassword = 'Confirm password';
      else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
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
        if (result.user && result.user.role === 'patient') {
          navigate('/patient-dashboard');
        } else {
          // If role not specified, still redirect to patient dashboard
          navigate('/patient-dashboard');
        }
      }
    } else {
      // Handle Patient Registration
      const patientData = {
        email: formData.email,
        password: formData.password,
        fullName: formData.fullName,
        phone: formData.phone
      };
      
      const result = await registerPatient(patientData);
      
      if (result.success) {
        const successMsg = result.message || 'Registration successful! You can now login.';
        setLocalSuccessMessage(successMsg);
        
        // Reset form and switch to login after 2 seconds
        setTimeout(() => {
          setFormData({
            email: '',
            password: '',
            fullName: '',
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
      title={isLogin ? "Patient Login" : "Patient Sign Up"}
      subtitle={isLogin 
        ? "Access your health records, book appointments, and manage your healthcare journey." 
        : "Join thousands of patients managing their health through e-ClinicX. Get started in minutes."}
      userType="patient"
    >
      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8">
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
                    Login
                  </button>
                  <button
                    type="button"
                    className={`btn ${!isLogin ? 'btn-success' : 'btn-outline-success'} px-4 py-2`}
                    onClick={() => setIsLogin(false)}
                    disabled={loading}
                  >
                    <i className="bi bi-person-plus me-2"></i>
                    Sign Up
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                {/* Email */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    placeholder="patient@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={loading}
                    required
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>

                {/* Password */}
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

                {/* Signup Fields */}
                {!isLogin && (
                  <>
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-semibold">Full Name</label>
                        <input
                          type="text"
                          name="fullName"
                          className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
                          placeholder="John Doe"
                          value={formData.fullName}
                          onChange={handleChange}
                          disabled={loading}
                          required
                          minLength="3"
                        />
                        {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
                      </div>
                      <div className="col-md-6 mb-3">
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
                    </div>

                    {/* Confirm Password */}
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

                    {/* Terms */}
                    <div className="form-check mb-4">
                      <input 
                        className="form-check-input" 
                        type="checkbox" 
                        id="terms" 
                        required 
                        disabled={loading}
                      />
                      <label className="form-check-label small" htmlFor="terms">
                        I agree to <Link to="/terms" className="text-success">Terms</Link> & <Link to="/privacy" className="text-success">Privacy</Link>
                      </label>
                    </div>
                  </>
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
                        {isLogin ? 'Logging in...' : 'Creating account...'}
                      </>
                    ) : (
                      <>
                        <i className={`bi ${isLogin ? 'bi-box-arrow-in-right' : 'bi-person-plus'} me-2`}></i>
                        {isLogin ? 'Login to Account' : 'Create Account'}
                      </>
                    )}
                  </button>
                </div>

                {/* Divider */}
                <div className="text-center my-4">
                  <span className="text-muted">or continue with</span>
                </div>

                {/* Social Login */}
                <div className="d-grid gap-2 mb-4">
                  <button type="button" className="btn btn-outline-secondary" disabled={loading}>
                    <i className="bi bi-google me-2"></i>
                    Continue with Google
                  </button>
                </div>

                {/* Switch Prompt */}
                <div className="text-center">
                  <p className="text-muted mb-0">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}
                    <button
                      type="button"
                      className="btn btn-link text-success text-decoration-none fw-semibold ms-1"
                      onClick={() => setIsLogin(!isLogin)}
                      disabled={loading}
                    >
                      {isLogin ? ' Sign Up' : ' Login'}
                    </button>
                  </p>
                </div>
              </form>
            </div>
          </div>

          {/* Security Info */}
          <div className="text-center mt-4">
            <div className="d-flex justify-content-center gap-3 small">
              <span className="text-muted">
                <i className="bi bi-shield-check text-success me-1"></i>
                Secure & Encrypted
              </span>
              <span className="text-muted">
                <i className="bi bi-lock text-success me-1"></i>
                HIPAA Compliant
              </span>
            </div>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default PatientAuth;