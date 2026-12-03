# Lab 08: Backend Development — Pharmacy Management System

## 1. Objective
The objective of this lab is to implement the RESTful backend API for the **Pharmacy Management System** using Node.js, Express.js, Mongoose, JWT authentication, and Bcrypt password hashing.

## 2. Backend Setup Commands
```bash
mkdir backend && cd backend
npm init -y
npm install express mongoose dotenv cors bcryptjs jsonwebtoken
npm install --save-dev nodemon
```

## 3. Database Models (Mongoose Schemas)

### A. User Model (`backend/models/User.js`)
```javascript
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ['Administrator', 'Pharmacist', 'Cashier'],
    default: 'Pharmacist'
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
```

### B. Medicine Inventory Model (`backend/models/Medicine.js`)
```javascript
const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  genericFormula: { type: String, required: true },
  category: { type: String, required: true },
  batchNumber: { type: String, required: true, unique: true },
  expiryDate: { type: Date, required: true },
  quantityInStock: { type: Number, required: true, min: 0 },
  unitPrice: { type: Number, required: true, min: 0 },
  supplierName: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Medicine', medicineSchema);
```

### C. Prescription Dispensing Model (`backend/models/DispensingRecord.js`)
```javascript
const mongoose = require('mongoose');

const dispensingSchema = new mongoose.Schema({
  medicineId: { type: mongoose.Schema.Types.ObjectId, ref: 'Medicine', required: true },
  patientName: { type: String, required: true },
  prescriptionRef: { type: String, required: true },
  quantityDispensed: { type: Number, required: true, min: 1 },
  dispensedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  dispensedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('DispensingRecord', dispensingSchema);
```

## 4. JWT Authentication Middleware (`backend/middleware/authMiddleware.js`)
```javascript
const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Not authorized, token missing' });
  }
  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token invalid or expired' });
  }
};

module.exports = { protect };
```

## 5. Core API Endpoints
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Admin | Register new pharmacy staff account with Bcrypt hash |
| `POST` | `/api/auth/login` | Public | Authenticate user and return signed JWT token |
| `GET` | `/api/medicines` | Protected | Retrieve all medicines, batch numbers, and expiry dates |
| `POST` | `/api/medicines` | Admin / Pharmacist | Add new medicine batch record to inventory |
| `PUT` | `/api/medicines/:id` | Admin / Pharmacist | Update stock quantity, unit price, or batch status |
| `POST` | `/api/dispensing` | Pharmacist | Validate expiry/stock, log prescription, and deduct stock |

## 6. Pushing Lab 08 to GitHub
```bash
git add backend/ docs/Lab-08-Backend-Development.md
git commit -m "Lab 08: Implement Express backend, Mongoose models, and JWT auth"
git push origin main
```
