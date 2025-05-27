import { useEffect, useState } from "react";
import axios from "axios";

const PatientLabTest = () => {
  const [labTests, setLabTests] = useState([]);
  const [selectedTest, setSelectedTest] = useState(null);
  const [testDate, setTestDate] = useState("");
  const [testTime, setTestTime] = useState("");
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [myBookings, setMyBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  const token = localStorage.getItem("token");

  const fetchLabTests = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/lab-tests", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setLabTests(res.data);
    } catch (err) {
      console.error("Error fetching lab tests:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchMyBookings = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/lab-orders/my", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMyBookings(res.data);
    } catch (err) {
      console.error("Error fetching bookings:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleBook = (test) => {
    setSelectedTest(test);
    setShowBookingModal(true);
  };

  const handleBookingSubmit = async () => {
    console.log({ selectedTest, testDate, testTime });
    if (!selectedTest || !testDate || !testTime) return;

    try {
      setBookingLoading(true);
      await axios.post(
        "http://localhost:5000/api/lab-orders",
        {
          testId: selectedTest.id,
          date: testDate,           
          time: testTime,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Test booked successfully");
      setShowBookingModal(false);
      setSelectedTest(null);
      setTestDate("");
      setTestTime("");
      fetchMyBookings();
    } catch (err) {
      console.error("Booking error:", err);
      alert("Failed to book test");
    } finally {
      setBookingLoading(false);
    }
  };

  useEffect(() => {
    fetchLabTests();
    fetchMyBookings();
  }, []);

  return (
    <div className="p-8 bg-gradient-to-br from-gray-900 to-gray-800 min-h-screen text-white">
      <h1 className="text-4xl font-bold mb-10 text-center text-purple-400">
        Book a Lab Test
      </h1>

      {/* Loader */}
      {loading && (
        <div className="text-center text-white text-lg mb-6 animate-pulse">
          Loading data, please wait...
        </div>
      )}

      {/* Available Lab Tests */}
      {!loading && (
        <div className="mb-12 p-8 bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl">
          <h2 className="text-3xl font-bold mb-6 text-purple-400">
            Available Lab Tests
          </h2>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-800">
                <th className="p-4 text-left">#</th>
                <th className="p-4 text-left">Test Name</th>
                <th className="p-4 text-left">Description</th>
                <th className="p-4 text-left">Price (KSH)</th>
                <th className="p-4 text-left">Hospital</th>
                <th className="p-4 text-left">Branch</th>
                <th className="p-4 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {labTests.map((test, index) => (
                <tr key={test.id} className="border-t border-gray-700">
                  <td className="p-4">{index + 1}</td>
                  <td className="p-4">{test.testName}</td>
                  <td className="p-4">{test.description}</td>
                  <td className="p-4">{test.price}</td>
                  <td className="p-4">{test.hospitalName}</td>
                  <td className="p-4">{test.branchName}</td>
                  <td className="p-4">
                    <button
                      onClick={() => handleBook(test)}
                      className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded"
                    >
                      Book
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* My Bookings */}
      {!loading && (
        <div className="p-8 bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl">
          <h2 className="text-3xl font-bold mb-6 text-purple-400">My Bookings</h2>
          {myBookings.length === 0 ? (
            <p className="text-gray-300">You have not booked any lab tests yet.</p>
          ) : (
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-800">
                  <th className="p-4 text-left">#</th>
                  <th className="p-4 text-left">Test</th>
                  <th className="p-4 text-left">Date</th>
                  <th className="p-4 text-left">Time</th>
                  <th className="p-4 text-left">Hospital</th>
                  <th className="p-4 text-left">Branch</th>
                  <th className="p-4 text-left">Status</th>
                  <th className="p-4 text-left">Decline Reason</th>
                </tr>
              </thead>
              <tbody>
                {myBookings.map((booking, index) => (
                  <tr key={booking.id} className="border-t border-gray-700">
                    <td className="p-4">{index + 1}</td>
                    <td className="p-4">{booking.LabTest?.testName}</td>
                    <td className="p-4">{booking.testDate}</td>
                    <td className="p-4">{booking.testTime}</td>
                    <td className="p-4">{booking.LabTest?.hospitalName}</td>
                    <td className="p-4">{booking.LabTest?.branchName}</td>
                    <td className="p-4 capitalize text-sm">{booking.status}</td>
                    <td className="p-4 capitalize text-sm">{booking.declineReason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white text-black p-6 rounded shadow-xl w-[400px]">
            <h3 className="text-xl font-bold mb-4">Book: {selectedTest?.testName}</h3>
            <label className="block mb-2">Select Date:</label>
            <input
              type="date"
              className="w-full border p-2 rounded mb-4"
              value={testDate}
              onChange={(e) => setTestDate(e.target.value)}
            />
            <label className="block mb-2">Select Time:</label>
            <input
              type="time"
              className="w-full border p-2 rounded mb-4"
              value={testTime}
              onChange={(e) => setTestTime(e.target.value)}
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowBookingModal(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleBookingSubmit}
                className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
                disabled={bookingLoading}
              >
                {bookingLoading ? "Booking..." : "Book Now"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientLabTest;

