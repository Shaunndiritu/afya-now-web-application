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
import PatientMedicines from './pages/PatientMedicines';
import PatientMedicineOrders from './pages/PatientMedicineOrders';
import AdminMedicines from './pages/AdminMedicines';
import AdminMedicineOrders from './pages/AdminMedicineOrders';
import AdminChooseDashboard from './pages/AdminChooseDashboard'; //Admin gets this page after logging in to choose which dashboard to go to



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
      <Route path="/medicines" element={<PatientMedicines />} />
      <Route path="/medicine-orders" element={<PatientMedicineOrders />} />
      <Route path="/Adminmedicines" element={<AdminMedicines />} />
      <Route path="/Admin-medicine-orders" element={<AdminMedicineOrders />} />
      <Route path="/admin-choose-dashboard" element={<AdminChooseDashboard />} />
    </Routes>
  );
}

export default App;


