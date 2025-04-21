import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:5000/api/auth/login", { 
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    
    if (response.ok) {
      alert("Login Successful!");
      localStorage.setItem("token", data.token);

      // **Fetch User Info**
      const userResponse = await fetch("http://localhost:5000/api/auth/me", {
        method: "GET",
        headers: { "Authorization": `Bearer ${data.token}` },
      });

      const userData = await userResponse.json();
      if (userResponse.ok) {
        localStorage.setItem("userName", userData.name); // ✅ Store user name

        const role = userData.role;

        if (role === "doctor") {
          // **Check if doctor is registered in the doctors table**
          const doctorResponse = await fetch("http://localhost:5000/api/doctors/me", {
            method: "GET",
            headers: { "Authorization": `Bearer ${data.token}` },
          });

          const doctorData = await doctorResponse.json();
          if (doctorResponse.ok && doctorData.id) {
            navigate("/doctor-portal");  // ✅ If doctor profile exists, go to Doctor Portal
          } else {
            navigate("/register-doctor"); // ✅ If doctor profile doesn't exist, go to registration
          }
        } else {
          navigate("/"); // ✅ Patients/Admins go to Home
        }
      } else {
        alert("Error fetching user data");
      }
    } else {
      alert(data.message || "Login failed");
    }
  };

  return (
    <div className="flex h-screen justify-center items-center bg-gradient-to-r from-blue-400 to-purple-500">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-xl shadow-lg w-96">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

        <input type="email" placeholder="Email" value={email} 
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <input type="password" placeholder="Password" value={password} 
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />

        <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition">
          Login
        </button>

        <p className="text-center text-sm mt-3">
          Don't have an account? <a href="/register" className="text-blue-600">Sign Up</a>
        </p>
      </form>
    </div>
  );
};

export default Login;

