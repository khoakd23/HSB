import mongoose from 'mongoose';

const WarehouseSchema = new mongoose.Schema({
  menuItem: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Menu',
    required: true
  },
  region: {
    type: String,
    enum: ['north', 'central', 'south', 'all'],
    required: true,
    default: 'all'
  },
  isInfinite: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['active', 'discontinued'],
    default: 'active'
  },
  quantity: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  minQuantity: {
    type: Number,
    default: 10
  },
  location: {
    type: String,
    default: 'Kho A'
  },
  lastRestockDate: {
    type: Date,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Warehouse', WarehouseSchema);
