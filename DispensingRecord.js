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
