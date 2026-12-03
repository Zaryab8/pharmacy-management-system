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
