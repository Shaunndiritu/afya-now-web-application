import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DoctorPortal from "./pages/DoctorPortal"; 
import RegisterDoctor from "./pages/RegisterDoctor";  
import SymptomPredictor from "./pages/SymptomPredictor"; // ✅ Import Symptom Predictor Page

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/doctor-portal" element={<DoctorPortal />} /> 
      <Route path="/register-doctor" element={<RegisterDoctor />} />  
      <Route path="/predictor" element={<SymptomPredictor />} />  {/* ✅ Added Symptom Predictor Route */}
    </Routes>
  );
}

export default App;


