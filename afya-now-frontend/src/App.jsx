import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DoctorPortal from "./pages/DoctorPortal"; 
import RegisterDoctor from "./pages/RegisterDoctor";  
import SymptomPredictor from "./pages/SymptomPredictor"; // Import Symptom Predictor Page
import AdminLabDashboard from "./pages/AdminLabDashboard"; //  Import Admin Lab Dashboard
import PatientLabTest from "./pages/PatientLabTests"; // Import Patient Lab Test Booking Page
import PatientAppointments from "./pages/PatientAppointments"; 


function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/doctor-portal" element={<DoctorPortal />} /> 
      <Route path="/register-doctor" element={<RegisterDoctor />} />  
      <Route path="/predictor" element={<SymptomPredictor />} />  {/* Symptom Predictor Route */}
      <Route path="/admin-dashboard" element={<AdminLabDashboard />} /> {/* Admin Lab Route */}
      <Route path="/book-lab" element={<PatientLabTest />} /> {/* patient lab test booking Route */}
      <Route path="/patient-appointments" element={<PatientAppointments />} /> {/* Patient Appointments Route */}
    </Routes>
  );
}

export default App;


