// AuthContext.js - UPDATED (No email verification)
import React, { createContext, useState, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

const API_BASE_URL = 'http://localhost:3002';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Create axios instance
  const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    }
  });

  // Doctor Registration - Simplified
  const registerDoctor = async (doctorData) => {
    console.log('🔄 Doctor registration...');
    setLoading(true);
    setError(null);
    setSuccessMessage(null);
    
    try {
      const response = await api.post('/users/registerDoctor', doctorData);
      
      if (response.status === 201) {
        const successMsg = response.data.message || 'Registration successful! You can now login.';
        setSuccessMessage(successMsg);
        
        return {
          success: true,
          data: response.data,
          message: successMsg
        };
        
      } else if (response.status === 409) {
        const errorMsg = response.data.message || 'This email is already registered.';
        setError(errorMsg);
        
        return {
          success: false,
          message: errorMsg
        };
        
      } else {
        const errorMsg = response.data.message || 'Registration failed.';
        setError(errorMsg);
        
        return {
          success: false,
          message: errorMsg
        };
      }
      
    } catch (error) {
      console.error('Registration error:', error);
      
      let errorMessage = 'Registration failed. ';
      
      if (error.response) {
        errorMessage = error.response.data?.message || 'Server error';
      } else if (error.request) {
        errorMessage = 'No response from server. Check backend.';
      } else {
        errorMessage = error.message;
      }
      
      setError(errorMessage);
      
      return {
        success: false,
        message: errorMessage
      };
      
    } finally {
      setLoading(false);
    }
  };

  // Patient Registration - Simplified
  const registerPatient = async (patientData) => {
    console.log('🔄 Patient registration...');
    setLoading(true);
    setError(null);
    setSuccessMessage(null);
    
    try {
      const response = await api.post('/users/registerPatient', patientData);
      
      if (response.status === 201) {
        const successMsg = response.data.message || 'Registration successful! You can now login.';
        setSuccessMessage(successMsg);
        
        return {
          success: true,
          data: response.data,
          message: successMsg
        };
        
      } else if (response.status === 409) {
        const errorMsg = response.data.message || 'This email is already registered.';
        setError(errorMsg);
        
        return {
          success: false,
          message: errorMsg
        };
        
      } else {
        const errorMsg = response.data.message || 'Registration failed.';
        setError(errorMsg);
        
        return {
          success: false,
          message: errorMsg
        };
      }
      
    } catch (error) {
      console.error('Registration error:', error);
      
      let errorMessage = 'Registration failed. ';
      
      if (error.response) {
        errorMessage = error.response.data?.message || 'Server error';
      } else if (error.request) {
        errorMessage = 'No response from server. Check backend.';
      } else {
        errorMessage = error.message;
      }
      
      setError(errorMessage);
      
      return {
        success: false,
        message: errorMessage
      };
      
    } finally {
      setLoading(false);
    }
  };

  // Login - Updated to redirect to specific dashboards
  const login = async (email, password) => {
    console.log('🔄 Login attempt:', email);
    setLoading(true);
    setError(null);
    setSuccessMessage(null);
    
    try {
      const response = await api.post('/users/login', { email, password });
      
      if (response.status === 200 && response.data.success) {
        const { token: authToken, user: userData } = response.data;
        
        // Store in localStorage
        localStorage.setItem('token', authToken);
        localStorage.setItem('user', JSON.stringify(userData));
        
        // Update state
        setToken(authToken);
        setUser(userData);
        
        return {
          success: true,
          data: response.data,
          message: 'Login successful!',
          user: userData
        };
        
      } else {
        const errorMsg = response.data?.message || 'Login failed';
        setError(errorMsg);
        
        return {
          success: false,
          message: errorMsg
        };
      }
      
    } catch (error) {
      console.error('Login error:', error);
      
      let errorMessage = 'Login failed. ';
      
      if (error.response) {
        errorMessage = error.response.data?.message || 'Server error';
      } else if (error.request) {
        errorMessage = 'No response from server. Check backend.';
      } else {
        errorMessage = error.message;
      }
      
      setError(errorMessage);
      
      return {
        success: false,
        message: errorMessage
      };
    } finally {
      setLoading(false);
    }
  };

  // Clear messages
  const clearError = () => setError(null);
  const clearSuccessMessage = () => setSuccessMessage(null);

  // Logout
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    setError(null);
    setSuccessMessage(null);
  };

  const value = {
    user,
    token,
    loading,
    error,
    successMessage,
    login,
    registerDoctor,
    registerPatient,
    logout,
    clearError,
    clearSuccessMessage,
    isAuthenticated: !!token
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};