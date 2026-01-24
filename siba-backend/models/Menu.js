import mongoose from 'mongoose';

const MenuSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  region: {
    type: String,
    enum: ['north', 'south', 'central', 'all'],
    default: 'all'
  },
  category: {
    type: String,
    enum: ['drink', 'food', 'dessert', 'combo'],
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  originalPrice: {
    type: Number,
    required: false
  },
  isFlashSale: {
    type: Boolean,
    default: false
  },
  soldCount: {
    type: Number,
    default: 0
  },
  image: {
    type: String,
    default: null
  },
  available: {
    type: Boolean,
    default: true
  },
  options: [{
    type: String,
    trim: true
  }],
  toppings: [{
    name: { type: String, trim: true },
    price: { type: Number, default: 0 }
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Menu', MenuSchema);
