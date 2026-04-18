import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AOS from "aos";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'aos/dist/aos.css';
import './index.css';

// Import Pages
import LandingPage from "./pages/LandingPage";
import PatientAuth from "./pages/PatientAuth";
import DoctorAuth from "./pages/DoctorAuth";
import FindDoctors from "./pages/FindDoctors";
import Services from "./Components/Services";
import AboutUs from "./pages/AboutUs";
import BookNow from "./pages/BookNow";
import EPharmacy from "./pages/EPharmacy";
import PharmacySuccess from './pages/PharmacySuccess';
import AppointmentSuccess from './pages/AppointmentSuccess';
import TestPage from "./pages/TestPage";
import { AuthProvider } from "./context/AuthContext";
import PageTransition from "./Components/PageTransition"

// Import Dashboard Components (You need to create these)
import PatientDashboard from "./pages/PatientDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";

function App() {
  useEffect(() => {
    AOS.init({ 
      duration: 1000, 
      once: true,
      offset: 100
    });
  }, []);

  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/Patient-Login" element={<PatientAuth />} />
          <Route path="/Doctor-Login" element={<DoctorAuth />} />
          <Route path="/patient-dashboard" element={<PatientDashboard />} />
          <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
          <Route path="/find-doctors" element={<FindDoctors />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/book-now" element={<BookNow />} />
          <Route path="/appointment/success" element={<AppointmentSuccess />} />
          <Route path="/e-pharmacy" element={<EPharmacy />} />
          <Route path="/pharmacy/success" element={<PharmacySuccess />} />
          <Route path="/test" element={<TestPage />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;