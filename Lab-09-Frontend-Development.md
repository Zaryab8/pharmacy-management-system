# Lab 09: Frontend Development — Pharmacy Management System

## 1. Objective
The objective of this lab is to build the React.js user interface for the **Pharmacy Management System**, allowing authorized staff to log in, manage medicine batches, monitor expiry dates, and record prescription dispensing.

## 2. Frontend Setup Commands
```bash
npx create-react-app frontend
cd frontend
npm install axios react-router-dom
```

## 3. API Client Configuration (`frontend/src/services/api.js`)
```javascript
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('pms_token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
```

## 4. Medicine Inventory Component (`frontend/src/pages/Inventory.jsx`)
```jsx
import React, { useEffect, useState } from 'react';
import API from '../services/api';

const Inventory = () => {
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        const { data } = await API.get('/medicines');
        setMedicines(data);
      } catch (err) {
        console.error('Error fetching medicine inventory:', err);
      }
    };
    fetchMedicines();
  }, []);

  const filtered = medicines.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.genericFormula.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="inventory-container">
      <h2>Pharmacy Medicine Inventory</h2>
      <input
        type="text"
        placeholder="Search by medicine name or generic formula..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <table>
        <thead>
          <tr>
            <th>Medicine Name</th>
            <th>Generic Formula</th>
            <th>Batch No.</th>
            <th>Expiry Date</th>
            <th>Stock Qty</th>
            <th>Unit Price</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((med) => (
            <tr key={med._id}>
              <td>{med.name}</td>
              <td>{med.genericFormula}</td>
              <td>{med.batchNumber}</td>
              <td>{new Date(med.expiryDate).toLocaleDateString()}</td>
              <td>{med.quantityInStock}</td>
              <td>Rs. {med.unitPrice}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Inventory;
```

## 5. Prescription Dispensing Component (`frontend/src/pages/Dispensing.jsx`)
```jsx
import React, { useState } from 'react';
import API from '../services/api';

const Dispensing = ({ medicines, refreshInventory }) => {
  const [formData, setFormData] = useState({
    medicineId: '',
    patientName: '',
    prescriptionRef: '',
    quantityDispensed: 1
  });
  const [statusMsg, setStatusMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/dispensing', formData);
      setStatusMsg('Prescription dispensed and stock updated successfully.');
      refreshInventory();
    } catch (error) {
      setStatusMsg(error.response?.data?.message || 'Dispensing validation failed.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="dispensing-form">
      <h3>Record Prescription Dispensing</h3>
      <select
        required
        value={formData.medicineId}
        onChange={(e) => setFormData({ ...formData, medicineId: e.target.value })}
      >
        <option value="">-- Select Medicine Batch --</option>
        {medicines.map((m) => (
          <option key={m._id} value={m._id}>
            {m.name} (Batch: {m.batchNumber} | Stock: {m.quantityInStock})
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Patient Name"
        required
        value={formData.patientName}
        onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
      />
      <input
        type="text"
        placeholder="Prescription Reference ID"
        required
        value={formData.prescriptionRef}
        onChange={(e) => setFormData({ ...formData, prescriptionRef: e.target.value })}
      />
      <input
        type="number"
        min="1"
        required
        value={formData.quantityDispensed}
        onChange={(e) => setFormData({ ...formData, quantityDispensed: Number(e.target.value) })}
      />
      <button type="submit">Confirm Dispensing</button>
      {statusMsg && <p>{statusMsg}</p>}
    </form>
  );
};

export default Dispensing;
```

## 6. Pushing Lab 09 to GitHub
```bash
git add frontend/ docs/Lab-09-Frontend-Development.md
git commit -m "Lab 09: Add React frontend inventory and prescription dispensing UI"
git push origin main
```
