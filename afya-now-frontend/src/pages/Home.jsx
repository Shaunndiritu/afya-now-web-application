import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const HomePage = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [userName, setUserName] = useState(null);
  const [showOptions, setShowOptions] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");

      if (token) {
        try {
          const response = await fetch("http://localhost:5000/api/auth/me", {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          const data = await response.json();
          if (response.ok) {
            setUserName(data.name);
            localStorage.setItem("userName", data.name);
          }
        } catch (error) {
          console.error("Error fetching user:", error);
        }
      }
    };

    fetchUser();
  }, []);

  const handleBottomButton = () => {
    if (!userName) {
      alert("Please login/register to continue.");
      setShowOptions(false);
    } else {
      setShowOptions(!showOptions);
    }
  };

  return (
    <div className="h-screen w-full flex flex-col font-sans">
      {/* Navbar */}
      <nav className="w-full flex justify-between items-center px-10 py-4 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-teal-600">AFYA NOW HEALTHCARE</h1>
        <div className="flex space-x-8">
          <Link to="/" className="font-medium text-gray-700 hover:text-teal-600 transition duration-300">Home</Link>
          <Link to="/about" className="font-medium text-gray-700 hover:text-teal-600 transition duration-300">Symptom Checker</Link>
          <Link to="/doctors" className="font-medium text-gray-700 hover:text-teal-600 transition duration-300">Doctors</Link>
          <Link to="/departments" className="font-medium text-gray-700 hover:text-teal-600 transition duration-300">Departments</Link>
          <Link to="/predictor" className="font-medium text-gray-700 hover:text-teal-600 transition duration-300">Disease Prediction</Link>
          <Link to="/blog" className="font-medium text-gray-700 hover:text-teal-600 transition duration-300">Blog</Link>
        </div>
        <div className="relative">
          {userName ? (
            <button 
              className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition duration-300"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              {userName}
            </button>
          ) : (
            <button 
              className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition duration-300"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              Get Started
            </button>
          )}
          
          {showDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg overflow-hidden">
              {userName ? (
                <button 
                  onClick={() => {
                    localStorage.removeItem("token");
                    localStorage.removeItem("userName");
                    window.location.reload();
                  }} 
                  className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-100 transition duration-300"
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link to="/login" className="block px-4 py-3 text-gray-700 hover:bg-gray-200 transition duration-300 rounded-md">Login</Link>
                  <Link to="/register" className="block px-4 py-3 text-gray-700 hover:bg-gray-200 transition duration-300 rounded-md">Register</Link>
                </>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <div className="flex flex-1 w-full items-center justify-between px-20 py-16 bg-gradient-to-r from-teal-50 to-teal-100">
        {/* Left Content */}
        <div className="w-1/2">
          <h2 className="text-6xl font-extrabold text-gray-800 leading-tight">Your Health Is Our Priority</h2>
          <p className="text-xl text-gray-600 mt-6">
            Book appointments, consult doctors, and access healthcare services from anywhere.
          </p>
          
          {/* 🔽 NEW Get Started Action Button */}
          <button
            className="mt-8 bg-teal-600 text-white px-10 py-4 rounded-full hover:bg-teal-700 transition duration-300 shadow-xl"
            onClick={handleBottomButton}
          >
            Get Started
          </button>

          {/* ✅ Show 4 options only if logged in */}
          {userName && showOptions && (
            <div className="mt-6 flex flex-col space-y-3 w-64">
              <button
                className="bg-white text-teal-600 border border-teal-600 px-6 py-2 rounded-lg hover:bg-teal-50"
                onClick={() => navigate("/predictor")}
              >
                Symptom Predictor
              </button>
              <button
                className="bg-white text-teal-600 border border-teal-600 px-6 py-2 rounded-lg hover:bg-teal-50"
                onClick={() => navigate("/book-lab")}
              >
                Book Lab Test
              </button>
              <button
                className="bg-white text-teal-600 border border-teal-600 px-6 py-2 rounded-lg hover:bg-teal-50"
                onClick={() => navigate("/patient-appointments")}
              >
                Book Appointment
              </button>
              <button
                className="bg-white text-teal-600 border border-teal-600 px-6 py-2 rounded-lg hover:bg-teal-50"
                onClick={() => navigate("/book-medicine")}
              >
                Book Medicine
              </button>
            </div>
          )}
        </div>

        {/* Right Content */}
        <div className="w-1/2 flex justify-center">
          <img src="/path/to/hero-image.png" alt="Healthcare" className="w-3/4 rounded-lg shadow-lg" />
        </div>
      </div>
    </div>
  );
};

export default HomePage;




