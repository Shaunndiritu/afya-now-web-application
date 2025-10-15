import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const AdminMedicines = () => {
  const [medicines, setMedicines] = useState([]);
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    quantityAvailable: '',
    manufacturer: '',
    expiryDate: ''
  });
  const [editingId, setEditingId] = useState(null); // For tracking which medicine is being edited
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/medicines');
      setMedicines(res.data);
    } catch (err) {
      console.error('Error fetching medicines:', err);
    }
  };

  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleEditInput = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await axios.post('http://localhost:5000/api/medicines', form, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setForm({
        name: '',
        description: '',
        price: '',
        quantityAvailable: '',
        manufacturer: '',
        expiryDate: ''
      });
      fetchMedicines();
    } catch (err) {
      console.error('Error adding medicine:', err);
    }
  };

  const deleteMedicine = async (id) => {
    if (!window.confirm("Are you sure you want to delete this medicine?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/medicines/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      fetchMedicines();
    } catch (err) {
      console.error('Error deleting medicine:', err);
    }
  };

  const startEditing = (med) => {
    setEditingId(med.id);
    setEditForm({ ...med });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const saveEdit = async () => {
    try {
      await axios.put(`http://localhost:5000/api/medicines/${editingId}`, editForm, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setEditingId(null);
      setEditForm({});
      fetchMedicines();
    } catch (err) {
      console.error('Error updating medicine:', err);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Admin  Manage Medicines</h1>
        <Link
          to="/Admin-medicine-orders"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          View Medicine Orders
        </Link>
      </div>

      <div className="bg-white p-4 rounded shadow mb-6">
        <h2 className="text-lg font-semibold mb-2">Add New Medicine</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(form).map(([key, val]) => (
            <input
              key={key}
              type="text"
              name={key}
              value={val}
              onChange={handleInput}
              placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
              className="border p-2 rounded"
            />
          ))}
        </div>
        <button
          onClick={handleSubmit}
          className="mt-4 px-6 py-2 bg-green-600 text-white rounded"
        >
          Add Medicine
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {medicines.map(med => (
          <div key={med.id} className="border p-4 rounded-xl shadow bg-white">
            {editingId === med.id ? (
              <>
                <input
                  type="text"
                  name="name"
                  value={editForm.name || ''}
                  onChange={handleEditInput}
                  className="w-full border p-1 mb-1 rounded"
                  placeholder="Name"
                />
                <input
                  type="text"
                  name="description"
                  value={editForm.description || ''}
                  onChange={handleEditInput}
                  className="w-full border p-1 mb-1 rounded"
                  placeholder="Description"
                />
                <input
                  type="number"
                  name="price"
                  value={editForm.price || ''}
                  onChange={handleEditInput}
                  className="w-full border p-1 mb-1 rounded"
                  placeholder="Price"
                />
                <input
                  type="number"
                  name="quantityAvailable"
                  value={editForm.quantityAvailable || ''}
                  onChange={handleEditInput}
                  className="w-full border p-1 mb-1 rounded"
                  placeholder="Quantity"
                />
                <input
                  type="text"
                  name="manufacturer"
                  value={editForm.manufacturer || ''}
                  onChange={handleEditInput}
                  className="w-full border p-1 mb-1 rounded"
                  placeholder="Manufacturer"
                />
                <input
                  type="date"
                  name="expiryDate"
                  value={editForm.expiryDate?.slice(0, 10) || ''}
                  onChange={handleEditInput}
                  className="w-full border p-1 mb-1 rounded"
                  placeholder="Expiry Date"
                />
                <div className="flex justify-end gap-2 mt-2">
                  <button onClick={saveEdit} className="bg-blue-600 text-white px-3 py-1 rounded">Save</button>
                  <button onClick={cancelEdit} className="bg-gray-500 text-white px-3 py-1 rounded">Cancel</button>
                </div>
              </>
            ) : (
              <>
                <h2 className="text-lg font-semibold">{med.name}</h2>
                <p>{med.description}</p>
                <p><strong>Price:</strong> KSh {med.price}</p>
                <p><strong>Stock:</strong> {med.quantityAvailable}</p>
                <p><strong>Expires:</strong> {med.expiryDate?.slice(0, 10)}</p>
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={() => startEditing(med)}
                    className="px-4 py-1 bg-yellow-500 text-white rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteMedicine(med.id)}
                    className="px-4 py-1 bg-red-500 text-white rounded"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminMedicines;


