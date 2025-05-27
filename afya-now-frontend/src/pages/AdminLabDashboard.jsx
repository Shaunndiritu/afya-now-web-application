import { useEffect, useState } from "react";
import axios from "axios";

const AdminLabDashboard = () => {
  const [labOrders, setLabOrders] = useState([]);
  const [labTests, setLabTests] = useState([]); // ✅ NEW STATE for available tests
  const [testName, setTestName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [declineReason, setDeclineReason] = useState("");
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [hospitalName, setHospitalName] = useState("");
  const [branchName, setBranchName] = useState("");


  const token = localStorage.getItem("token");

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/lab-orders", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setLabOrders(res.data);
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
  };

  const fetchLabTests = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/lab-tests", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setLabTests(res.data);
    } catch (err) {
      console.error("Error fetching lab tests:", err);
    }
  };

  const createLabTest = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/lab-tests",
        { testName, description, price, hospitalName, branchName },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Lab test created successfully");
      setTestName("");
      setDescription("");
      setPrice("");
      fetchLabTests(); // ✅ Fetch tests again after adding
    } catch (err) {
      alert("Failed to create lab test");
    }
  };

  const acceptOrder = async (id) => {
    await axios.put(`http://localhost:5000/api/lab-orders/${id}/accept`, {}, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchOrders();
  };

  const declineOrder = async () => {
    if (!selectedOrderId) return;
    await axios.put(
      `http://localhost:5000/api/lab-orders/${selectedOrderId}/decline`,
      { declineReason },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setDeclineReason("");
    setSelectedOrderId(null);
    fetchOrders();
  };

  useEffect(() => {
    fetchOrders();
    fetchLabTests(); // ✅ Fetch tests when page loads
  }, []);

  return (
    <div className="p-8 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 min-h-screen text-white">
      <h1 className="text-5xl font-extrabold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
        Admin Lab Test Dashboard
      </h1>

      {/* Create Lab Test Section */}
      <div className="mb-12 p-8 bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl">
        <h2 className="text-3xl font-bold mb-6 text-purple-400">Create New Lab Test</h2>
        <div className="flex flex-col gap-6">
          <input
            className="p-4 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-4 focus:ring-purple-400"
            placeholder="Test Name"
            value={testName}
            onChange={(e) => setTestName(e.target.value)}
          />
          <textarea
            className="p-4 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-4 focus:ring-purple-400"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <input
            className="p-4 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-4 focus:ring-purple-400"
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <input
           className="p-4 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-4 focus:ring-purple-400"
           placeholder="Hospital Name"
           value={hospitalName}
           onChange={(e) => setHospitalName(e.target.value)}
          />
          <input
           className="p-4 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-4 focus:ring-purple-400"
           placeholder="Branch Name"
           value={branchName}
           onChange={(e) => setBranchName(e.target.value)}
           />
 <button
   onClick={createLabTest}
   className="bg-gradient-to-r from-green-400 to-green-600 text-white px-6 py-3 rounded-lg hover:from-green-500 hover:to-green-700 transition-all shadow-lg"
  >
            Add Test
          </button>
        </div>
      </div>

      {/* Available Lab Tests Section */}
      <div className="mb-12 p-8 bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl">
        <h2 className="text-3xl font-bold mb-6 text-purple-400">Available Lab Tests</h2>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-800">
              <th className="p-4 text-left">#</th>
              <th className="p-4 text-left">Test Name</th>
              <th className="p-4 text-left">Description</th>
              <th className="p-4 text-left">Price (KSH)</th>
              <th className="p-4 text-left">Hospital</th>
              <th className="p-4 text-left">Branch</th>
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Lab Orders Section */}
      <div className="p-8 bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl">
        <h2 className="text-3xl font-bold mb-6 text-purple-400">Lab Test Orders</h2>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-800">
              <th className="p-4 text-left">#</th>
              <th className="p-4 text-left">Patient</th>
              <th className="p-4 text-left">Test</th>
              <th className="p-4 text-left">Date</th>
              <th className="p-4 text-left">Time</th>
              <th className="p-4 text-left">Hospital</th>
              <th className="p-4 text-left">Branch</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {labOrders.map((order, i) => (
              <tr key={order.id} className="border-t border-gray-700">
                <td className="p-4">{i + 1}</td>
                <td className="p-4">{order.User?.name}</td>
                <td className="p-4">{order.LabTest?.testName}</td>
                <td className="p-4">{order.testDate}</td>
                <td className="p-4">{order.testTime}</td>
                <td className="p-4">{order.LabTest?.hospitalName}</td>
                <td className="p-4">{order.LabTest?.branchName}</td>
                <td className="p-4 text-sm capitalize">{order.status}</td>
                <td className="p-4 flex gap-4">
                  {order.status === "pending" && (
                    <>
                      <button
                        onClick={() => acceptOrder(order.id)}
                        className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-4 py-2 rounded-lg hover:from-blue-600 hover:to-blue-800 transition-all shadow-md"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => setSelectedOrderId(order.id)}
                        className="bg-gradient-to-r from-red-500 to-red-700 text-white px-4 py-2 rounded-lg hover:from-red-600 hover:to-red-800 transition-all shadow-md"
                      >
                        Decline
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Decline Modal */}
      {selectedOrderId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl w-[400px]">
            <h3 className="text-xl font-bold mb-4 text-purple-400">Decline Reason</h3>
            <textarea
              className="w-full border border-gray-700 rounded-lg p-4 bg-gray-900 text-white focus:outline-none focus:ring-4 focus:ring-red-400 mb-6"
              value={declineReason}
              onChange={(e) => setDeclineReason(e.target.value)}
              placeholder="Provide reason for declining this test"
            ></textarea>
            <div className="flex justify-end gap-4">
              <button
                onClick={() => setSelectedOrderId(null)}
                className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={declineOrder}
                className="px-6 py-3 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg hover:from-red-600 hover:to-red-800 transition-all shadow-md"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminLabDashboard;


