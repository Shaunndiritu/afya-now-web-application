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
                <div className="flex flex-col space-y-3 w-64">
                  <Link to="/login" className="block px-4 py-3 text-gray-700 hover:bg-gray-200 transition duration-300 rounded-md">Login</Link>
                  <Link to="/register" className="block px-4 py-3 text-gray-700 hover:bg-gray-200 transition duration-300 rounded-md">Register</Link>
                </div>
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
          
          {/* NEW Get Started Action Button */}
          <button
            className="mt-8 bg-teal-600 text-white px-10 py-4 rounded-full hover:bg-teal-700 transition duration-300 shadow-xl"
            onClick={handleBottomButton}
          >
            Our Services
          </button>

          {/* ✅ Show 4 options only if logged in */}
          {userName && showOptions && (
            <div className="mt-6 flex flex-col space-y-3 w-64">
              <button
                className="flex items-center bg-white text-teal-600 border border-teal-600 px-5 py-3 rounded-lg hover:bg-teal-50"
                onClick={() => navigate("/predictor")}
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
                <span>Symptom Predictor</span>
              </button>
              <button
                className="flex items-center bg-white text-teal-600 border border-teal-600 px-5 py-3 rounded-lg hover:bg-teal-50"
                onClick={() => navigate("/book-lab")}
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                </svg>
                <span>Book Lab Test</span>
              </button>
              <button
                className="flex items-center bg-white text-teal-600 border border-teal-600 px-5 py-3 rounded-lg hover:bg-teal-50"
                onClick={() => navigate("/patient-appointments")}
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
                <span>Book Appointment</span>
              </button>

              <button
                className="flex items-center bg-white text-teal-600 border border-teal-600 px-5 py-3 rounded-lg hover:bg-teal-50"
                onClick={() => navigate("/medicines")}
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                </svg>
                <span>Book Medicine</span>
              </button>
            </div>
          )}
        </div>

        {/* Right Content */}
  {  /*    <div className="w-1/2 flex justify-center">
          <img src="/path/to/hero-image.png" alt="Healthcare" className="w-3/4 rounded-lg shadow-lg" />
        </div>  */}
      </div>
    </div>
  );
};

export default HomePage;
