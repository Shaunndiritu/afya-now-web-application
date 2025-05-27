import { useEffect, useState } from "react";
import axios from "axios";

const PatientAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    age: "",
    gender: "",
    allergies: "",
    description: "",
    contactInfo: "",
  });

  const token = localStorage.getItem("token");

  const fetchAppointments = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/appointments", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAppointments(res.data);
    } catch (error) {
      console.error("Error fetching appointments:", error);
    }
  };

  const fetchDoctors = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/doctors/all", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setDoctors(res.data);
    } catch (error) {
      console.error("Error fetching doctors:", error);
    }
  };

  const handleBookClick = (doctor) => {
    setSelectedDoctor(doctor);
    setShowBookingModal(true);
  };

  const handleBooking = async () => {
    try {
      const payload = {
        doctorId: selectedDoctor.id,
        ...formData,
      };

      await axios.post("http://localhost:5000/api/appointments", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("Appointment booked successfully!");
      setShowBookingModal(false);
      setFormData({ date: "", time: "", age: "", gender: "", allergies: "", description: "", contactInfo: "" });
      fetchAppointments();
    } catch (error) {
      console.error("Booking failed:", error);
      alert("Failed to book appointment");
    }
  };

  useEffect(() => {
    fetchAppointments();
    fetchDoctors();
  }, []);

  const filteredDoctors = doctors.filter((doc) =>
    doc.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-teal-700 text-center">Patient Appointments</h1>

      {/* Bookable Doctors */}
      <div className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Book a New Appointment</h2>
        <input
          type="text"
          placeholder="Search by specialty"
          className="mb-4 p-2 border w-full md:w-1/2 rounded shadow"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doc) => (
            <div key={doc.id} className="bg-white p-4 rounded shadow">
              <h3 className="font-bold text-lg">Dr. {doc.name}</h3>
              <p className="text-sm text-gray-600 mb-2">Specialty: {doc.specialty
                }</p>
              <p className="text-sm text-gray-500">Available: {doc.availability}</p>
              <p className="text-sm text-gray-500">Hospital Name: {doc.hospitalName}</p>
              <p className="text-sm text-gray-500">Branch: {doc.branchName}</p>
              <p className="text-sm text-gray-500">Contact Information: {doc.contactInfo}</p>

              <button
                onClick={() => handleBookClick(doc)}
                className="mt-3 px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700"
              >
                Book Appointment
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Booked Appointments */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">My Appointments</h2>
        {appointments.length === 0 ? (
          <p>No appointments found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {appointments.map((appt) => {
        const formattedDate = new Date(appt.date).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        });

        return (
          <div key={appt.id} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold text-lg">Date: {formattedDate}</h3>
            <p className="text-gray-600">Time: {appt.time}</p>
            <p className="text-gray-600">Status: <span className="capitalize">{appt.status}</span></p>
            <p className="text-gray-600">
              Doctor: {appt.doctor?.name || "Unavailable"} 
            </p>
            <p className="text-sm text-gray-500 mt-2">Reason: {appt.description || "-"}</p>
          </div>
        );
      })}
    </div>
  )}
</div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
            <h2 className="text-xl font-bold mb-4">Book Appointment with Dr. {selectedDoctor.name}</h2>
            <div className="space-y-3">
              <input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="w-full border p-2 rounded" />
              <input type="time" value={formData.time} onChange={(e) => setFormData({ ...formData, time: e.target.value })} className="w-full border p-2 rounded" />
              <input type="number" placeholder="Age" value={formData.age} onChange={(e) => setFormData({ ...formData, age: e.target.value })} className="w-full border p-2 rounded" />
              <select value={formData.gender} onChange={(e) => setFormData({ ...formData, gender: e.target.value })} className="w-full border p-2 rounded">
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              <textarea placeholder="Allergies" value={formData.allergies} onChange={(e) => setFormData({ ...formData, allergies: e.target.value })} className="w-full border p-2 rounded"></textarea>
              <textarea placeholder="Reason for visit" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="w-full border p-2 rounded"></textarea>
              <input type="text" placeholder="Contact Info (Email/Phone)" value={formData.contactInfo} onChange={(e) => setFormData({ ...formData, contactInfo: e.target.value })} className="w-full border p-2 rounded" />
            </div>
            <div className="flex justify-end gap-4 mt-4">
              <button onClick={() => setShowBookingModal(false)} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
              <button onClick={handleBooking} className="px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700">Confirm</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientAppointments;



