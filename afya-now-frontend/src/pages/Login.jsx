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
        headers: { Authorization: `Bearer ${data.token}` },
      });

      const userData = await userResponse.json();
      if (userResponse.ok) {
        localStorage.setItem("userName", userData.name);

        const role = userData.role;

        if (role === "doctor") {
          const doctorResponse = await fetch("http://localhost:5000/api/doctors/me", {
            method: "GET",
            headers: { Authorization: `Bearer ${data.token}` },
          });

          const doctorData = await doctorResponse.json();
          if (doctorResponse.ok && doctorData.id) {
            navigate("/doctor-portal");
          } else {
            navigate("/register-doctor");
          }
        } else if (role === "admin") {
          navigate("/admin-choose-dashboard");
        } else {
          navigate("/");
        }
      } else {
        alert("Error fetching user data");
      }
    } else {
      alert(data.message || "Login failed");
    }
  };

  return (
    <div className="flex h-screen justify-center items-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      <form
        onSubmit={handleLogin}
        className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-96"
      >
        <h2 className="text-3xl font-extrabold text-center mb-6 text-white">
          Welcome Back
        </h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-4 mb-4 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-4 focus:ring-indigo-400"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-4 mb-6 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-4 focus:ring-indigo-400"
          required
        />

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-green-400 to-green-600 text-white py-3 rounded-lg hover:from-green-500 hover:to-green-700 transition-all shadow-lg"
        >
          Login
        </button>

        <p className="text-center text-sm mt-4 text-white">
          Don't have an account?{" "}
          <a
            href="/register"
            className="text-indigo-300 hover:text-indigo-400 transition"
          >
            Sign Up
          </a>
        </p>
      </form>
    </div>
  );
};

export default Login;

