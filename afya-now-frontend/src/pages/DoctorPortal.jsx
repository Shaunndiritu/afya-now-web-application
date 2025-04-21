import React, { useEffect, useState } from "react";
import axios from "axios";

const DoctorPortal = () => {
  const [doctor, setDoctor] = useState({ name: "", availability: "" });
  const [appointments, setAppointments] = useState([]);
  const [availability, setAvailability] = useState("");
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    fetchDoctorDetails();
    fetchAppointments();
  }, []);

  const fetchDoctorDetails = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("No token found. Redirecting to login...");
        return;
      }
      const res = await axios.get("http://localhost:5000/api/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setDoctor(res.data);
      setAvailability(res.data.availability || "");
    } catch (error) {
      console.error("Error fetching doctor details:", error.response?.data || error.message);
    }
  };

  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("No token found. Redirecting to login...");
        return;
      }
      const res = await axios.get("http://localhost:5000/api/appointments/doctor", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const updatedAppointments = res.data.map((appointment) => ({
        ...appointment,
        patientName: appointment.patient?.name || "Unknown Patient",
      }));

      setAppointments(Array.isArray(updatedAppointments) ? updatedAppointments : []);
    } catch (error) {
      console.error("Error fetching appointments:", error.response?.data || error.message);
    }
  };

  const updateAvailability = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:5000/api/doctors/availability",
        { availability },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setSuccessMessage("Availability updated successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);
      fetchDoctorDetails();
    } catch (error) {
      console.error("Error updating availability:", error.response?.data || error.message);
    }
  };

  const handleAppointment = async (id, status) => {
    try {
      const token = localStorage.getItem("token");
      await axios.patch(
        `http://localhost:5000/api/appointments/${id}/status`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setSuccessMessage(`Appointment ${status} successfully!`);
      setTimeout(() => setSuccessMessage(""), 3000);
      fetchAppointments();
    } catch (error) {
      console.error("Error updating appointment:", error.response?.data || error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-purple-50 p-6 flex flex-col items-center overflow-y-auto">
      {/* Header */}
      <header className="w-full max-w-4xl flex justify-between items-center bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-lg shadow-2xl">
        <h1 className="text-2xl font-bold text-white">
          Welcome, Dr. {doctor.name || "Loading..."}
        </h1>
        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition duration-300"
        >
          Logout
        </button>
      </header>

      {/* Success Message */}
      {successMessage && (
        <div className="bg-green-500 text-white px-4 py-2 rounded-md mt-4 animate-fade-in">
          {successMessage}
        </div>
      )}

      {/* Availability Section */}
      <div className="w-full max-w-4xl bg-white p-6 mt-6 rounded-lg shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Set Availability</h2>
        <p className="text-gray-600 text-sm mb-4">
          Enter your availability in this format: <br />
          <strong>Monday-Friday 10 AM - 4 PM</strong> or <strong>Weekends 9 AM - 3 PM</strong>
        </p>
        <input
          type="text"
          placeholder="e.g., Monday-Friday 10 AM - 4 PM"
          value={availability}
          onChange={(e) => setAvailability(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={updateAvailability}
          className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-6 py-2 rounded-lg mt-4 transition duration-300"
        >
          Save Availability
        </button>
      </div>

      {/* Appointments Section */}
      <div className="w-full max-w-4xl bg-white p-6 mt-6 rounded-lg shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Appointment Requests</h2>
        {appointments.length > 0 ? (
          appointments.map((appointment) => (
            <div
              key={appointment.id}
              className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg mb-4 flex justify-between items-center shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div>
                <p className="text-lg font-medium text-gray-800">{appointment.patientName}</p>
                <p className="text-gray-600">
                  {appointment.date}, {appointment.time}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleAppointment(appointment.id, "accepted")}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md transition duration-300"
                >
                  Accept
                </button>
                <button
                  onClick={() => handleAppointment(appointment.id, "declined")}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition duration-300"
                >
                  Decline
                </button>
                <button
                  onClick={() => setSelectedAppointment(appointment)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-md transition duration-300"
                >
                  View Details
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-600">No appointments available</p>
        )}
      </div>

      {/* Modal for Patient Details */}
      {selectedAppointment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Patient Details</h2>
            <div className="space-y-2">
              <p><strong>Name:</strong> {selectedAppointment.patientName}</p>
              <p><strong>Age:</strong> {selectedAppointment.age || "N/A"}</p>
              <p><strong>Gender:</strong> {selectedAppointment.gender || "N/A"}</p>
              <p><strong>Allergies:</strong> {selectedAppointment.allergies || "None"}</p>
              <p><strong>Description:</strong> {selectedAppointment.description || "N/A"}</p>
              <p><strong>Contact:</strong> {selectedAppointment.contactInfo || "N/A"}</p>
            </div>
            <button
              onClick={() => setSelectedAppointment(null)}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md mt-4 transition duration-300"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorPortal;







