// pages/PatientMedicineOrders.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const PatientMedicineOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/medicine-orders/my', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      setOrders(res.data);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Accepted': return 'bg-blue-100 text-blue-800';
      case 'Declined': return 'bg-red-100 text-red-800';
      case 'Out for Delivery': return 'bg-purple-100 text-purple-800';
      case 'Completed': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-900 to-blue-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-6">My Medicine Orders</h1>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="bg-gray-800 bg-opacity-75 p-6 rounded-xl shadow-2xl mb-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Order #{order.id}</h2>
              <span className={`px-3 py-1 rounded-full ${getStatusColor(order.status)}`}>
                {order.status}
              </span>
            </div>
            <p>
              <span className="font-semibold">Delivery Location:</span> {order.deliveryLocation}
            </p>
            <p>
              <span className="font-semibold">Payment Method:</span> {order.paymentMethod}
            </p>
            {order.paymentMethod === 'Mpesa' && (
              <p>
                <span className="font-semibold">Payment Number:</span> {order.paymentNumber}
              </p>
            )}
            <p>
              <span className="font-semibold">Patient Contact:</span> {order.patientContact}
            </p>
          </div>
        ))
      )}
    </div>
  );
};

export default PatientMedicineOrders;
