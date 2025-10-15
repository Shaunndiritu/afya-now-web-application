import React, { useEffect, useState } from 'react';
import axios from 'axios';


const AdminMedicineOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/medicine-orders', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setOrders(res.data);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    }
  };

  const updateStatus = async (id, status) => {
    let endpoint = '';
    let payload = {};
    
    switch (status) {
      case 'Accepted':
        endpoint = 'accept';
        break;
      case 'Declined':
        endpoint = 'decline';
        const reason = prompt("Enter reason for decline:");
        payload = { declineReason: reason };
        break;
      case 'Out for Delivery':
        endpoint = 'deliver';
        break;
      case 'Completed':
        endpoint = 'complete';
        break;
      default:
        return;
    }
  
    try {
      await axios.put(`http://localhost:5000/api/medicine-orders/${id}/${endpoint}`, payload, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      fetchOrders(); // Refresh orders after status change
    } catch (err) {
      console.error(`Error updating order status to ${status}:`, err);
    }
  };
  
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">All Medicine Orders</h1>
      <div className="space-y-4">
        {orders.map(order => (
          <div key={order.id} className="p-4 border rounded-xl bg-white shadow">
            <h2 className="font-semibold">Order #{order.id} – {order.status}</h2>
            <p><strong>Patient:</strong> {order.patientName}</p>
            <p><strong>Contact:</strong> {order.contact}</p>
            <p><strong>Delivery Location:</strong> {order.deliveryLocation}</p>
            <p><strong>Payment:</strong> {order.paymentMethod} {order.paymentMethod === 'Mpesa' && `(Mpesa ${order.paymentNumber})`}</p>

            <ul className="list-disc ml-5 mt-2">
              {order.items.map((item, idx) => (
                <li key={idx}>{item.name} – Qty: {item.quantity}</li>
              ))}
            </ul>

            {order.declineReason && (
              <p className="text-red-600 mt-1"><strong>Decline Reason:</strong> {order.declineReason}</p>
            )}

            <div className="mt-4 space-x-2">
              <button onClick={() => updateStatus(order.id, 'Accepted')} className="bg-blue-500 text-white px-4 py-1 rounded">Accept</button>
              <button onClick={() => updateStatus(order.id, 'Declined')} className="bg-red-500 text-white px-4 py-1 rounded">Decline</button>
              <button onClick={() => updateStatus(order.id, 'Out for Delivery')} className="bg-purple-500 text-white px-4 py-1 rounded">Out for Delivery</button>
              <button onClick={() => updateStatus(order.id, 'Completed')} className="bg-green-500 text-white px-4 py-1 rounded">Completed</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminMedicineOrders;
