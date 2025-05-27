import { useState } from "react";
import { useNavigate } from "react-router-dom";

const RegisterDoctor = () => {
  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [availability, setAvailability] = useState("");
  const [hospitalName, setHospitalName] = useState("");
  const [branchName, setBranchName] = useState("");
  const [contactInfo, setContactInfo] = useState("");

  const navigate = useNavigate();

  const handleDoctorRegistration = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    const response = await fetch("http://localhost:5000/api/doctors/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name, specialty, availability, hospitalName, branchName, contactInfo }),
    });

    const data = await response.json();

    if (response.ok) {
      alert("Doctor registered successfully!");
      navigate("/doctor-portal"); // Redirect to Doctor Portal
    } else {
      alert(data.message || "Registration failed");
    }
  };

  return (
    <div className="flex h-screen justify-center items-center bg-gradient-to-r from-blue-400 to-purple-500">
      <form onSubmit={handleDoctorRegistration} className="bg-white p-8 rounded-xl shadow-lg w-96">
        <h2 className="text-2xl font-bold text-center mb-6">Doctor Registration</h2>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <input
          type="text"
          placeholder="Specialty"
          value={specialty}
          onChange={(e) => setSpecialty(e.target.value)}
          className="w-full p-3 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <input
          type="text"
          placeholder="Hospital Name"
          value={hospitalName}
          onChange={(e) => setHospitalName(e.target.value)}
          className="w-full p-3 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <input
          type="text"
          placeholder="Branch Name"
          value={branchName}
          onChange={(e) => setBranchName(e.target.value)}
          className="w-full p-3 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <input
          type="text"
          placeholder="contact info (phone/email)"
          value={contactInfo}
          onChange={(e) => setContactInfo(e.target.value)}
          className="w-full p-3 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <input
          type="text"
          placeholder="Availability (e.g., Mon-Fri, 9AM-5PM)"
          value={availability}
          onChange={(e) => setAvailability(e.target.value)}
          className="w-full p-3 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />

        <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition">
          Register
        </button>

        <p className="text-center text-sm mt-3">
          Already registered? <a href="/doctor-portal" className="text-blue-600">Go to Portal</a>
        </p>
      </form>
    </div>
  );
};

export default RegisterDoctor;



