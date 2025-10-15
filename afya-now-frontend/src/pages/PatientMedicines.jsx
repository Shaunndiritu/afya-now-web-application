import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";

const PatientMedicines = () => {
  const [medicines, setMedicines] = useState([]);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [deliveryLocation, setDeliveryLocation] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [paymentNumber, setPaymentNumber] = useState(''); 
  const [patientContact, setPatientContact] = useState(''); 
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/medicines');
      setMedicines(res.data);
    } catch (error) {
      console.error('Failed to fetch medicines:', error);
    }
  };

  const addToCart = (medicine) => {
    const exists = cart.find(item => item.id === medicine.id);
    if (exists) {
      setCart(cart.map(item =>
        item.id === medicine.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...medicine, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, quantity) => {
    setCart(cart.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const handleOrder = async () => {
    if (!deliveryLocation) {
      alert('Please enter delivery location');
      return;
    }
    if (!patientContact) {
      alert('Please enter patient contact');
      return;
    }
    if (paymentMethod === 'Mpesa' && !paymentNumber) {
      alert('Please enter Mpesa number');
      return;
    }

    const orderData = {
      items: cart.map(item => ({
        medicineId: item.id,
        quantity: item.quantity
      })),
      deliveryLocation,
      paymentMethod,
      paymentNumber: paymentMethod === 'Mpesa' ? paymentNumber : null,
      patientContact
    };

    try {
      await axios.post('http://localhost:5000/api/medicine-orders', orderData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      setCart([]);
      setShowCart(false);
      setDeliveryLocation('');
      setPaymentNumber(''); 
      setPatientContact('');
      setSuccessMessage('Order placed successfully!');
      setTimeout(() => setSuccessMessage(''), 5000);
    } catch (error) {
      console.error('Failed to place order:', error);
      alert('Order failed. Please try again.');
    }
  };

  const total = cart.reduce((sum, item) => sum + item.quantity * item.price, 0);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Available Medicines</h1>

      <button
        className="mb-6 bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700"
        onClick={() => navigate('/medicine-orders')}
      >
        View My Medicine Orders
      </button>

      {/* ✅ Duplicate success message block removed */}
      {successMessage && (
        <div className="bg-green-100 border border-green-400 text-green-700 p-4 rounded mb-4">
          {successMessage}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {medicines.map((med) => (
          <div key={med.id} className="border rounded-xl shadow-xl p-6 bg-gradient-to-r from-purple-900 to-blue-900 hover:shadow-2xl transition-shadow duration-300 text-white">
            <h2 className="text-xl font-bold mb-3">{med.name}</h2>
            <p className="mb-2 text-gray-300">{med.description}</p>
            <p className="mb-1">
              <span className="font-semibold">Price:</span> KSh {med.price}
            </p>
            <p className="mb-1">
              <span className="font-semibold">Manufacturer:</span> {med.manufacturer}
            </p>
            <p className="mb-1">
              <span className="font-semibold">Expires:</span> {med.expiryDate}
            </p>
            <p className="mb-4">
              <span className="font-semibold">Stock:</span> {med.quantityAvailable}
            </p>
            <button
              onClick={() => addToCart(med)}
              className="mt-2 bg-gradient-to-r from-blue-500 to-blue-700 text-white px-4 py-2 rounded-lg hover:from-blue-600 hover:to-blue-800 transition-colors duration-300"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={() => setShowCart(true)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-green-500 to-green-700 text-white px-6 py-3 rounded-full shadow-xl hover:from-green-600 hover:to-green-800 transition-transform duration-300 transform hover:scale-110"
      >
        View Cart ({cart.length})
      </button>

      {showCart && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-end">
          <div className="w-full max-w-md bg-white p-6 overflow-y-auto h-full shadow-lg">
            <h2 className="text-xl font-bold mb-4">Your Cart</h2>
            {cart.map(item => (
              <div key={item.id} className="mb-4 border-b pb-2">
                <p className="font-semibold">{item.name}</p>
                <div className="flex items-center gap-2">
                  <label>Qty:</label>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={e => updateQuantity(item.id, parseInt(e.target.value))}
                    className="w-16 border rounded px-2 py-1"
                  />
                  <button
                    className="text-red-500 ml-auto"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
                <p>Total: KSh {item.quantity * item.price}</p>
              </div>
            ))}

            <div className="mt-4">
              <p className="font-bold">Total Amount: KSh {total}</p>

              <label className="block mt-4">Delivery Location</label>
              <input
                type="text"
                value={deliveryLocation}
                onChange={e => setDeliveryLocation(e.target.value)}
                className="w-full border rounded px-3 py-2"
              />

              <label className="block mt-4">Patient Contact</label> 
              <input
                type="text"
                value={patientContact}
                onChange={e => setPatientContact(e.target.value)}
                className="w-full border rounded px-3 py-2"
              />

              <label className="block mt-4">Payment Method</label>
              <select
                value={paymentMethod}
                onChange={e => setPaymentMethod(e.target.value)}
                className="w-full border rounded px-3 py-2"
              >
                <option value="Cash on Delivery">Cash on Delivery</option>
                <option value="Mpesa">Mpesa</option>
              </select>

              {paymentMethod === 'Mpesa' && (
                <>
                  <label className="block mt-4">Mpesa Number</label>
                  <input
                    type="text"
                    value={paymentNumber}
                    onChange={e => setPaymentNumber(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                  />
                </>
              )}

              <button
                className="mt-6 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-full"
                onClick={handleOrder}
              >
                Place Order
              </button>

              <button
                className="mt-3 text-sm text-gray-600 underline w-full"
                onClick={() => setShowCart(false)}
              >
                Close Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientMedicines;
