const mongoose = require('mongoose');

const maintenanceLogSchema = new mongoose.Schema({
  equipment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Equipment',
    required: true,
  },
  maintenanceDate: {
    type: Date,
    required: [true, 'Please add maintenance date'],
    default: Date.now,
  },
  notes: {
    type: String,
    required: [true, 'Please add maintenance notes'],
  },
  performedBy: {
    type: String,
    required: [true, 'Please add who performed the maintenance'],
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('MaintenanceLog', maintenanceLogSchema);