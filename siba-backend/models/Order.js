import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    unique: true,
    required: true,
  },
  items: [
    {
      menuItem: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Menu",
        required: true,
      },
      quantity: {
        type: Number,
        required: true,
      },
      price: {
        type: Number,
        required: true,
      },
      selectedOption: {
        type: String,
        trim: true,
      },
      selectedToppings: [
        {
          name: { type: String, trim: true },
          price: { type: Number, default: 0 },
        },
      ],
      note: {
        type: String,
        trim: true,
      },
    },
  ],
  totalAmount: {
    type: Number,
    required: true,
  },
  location: {
    type: String,
    trim: true,
    default: "",
  },
  shippingType: {
    type: String,
    enum: ["delivery", "pickup"],
    default: "delivery",
  },
  shippingFee: {
    type: Number,
    default: 0,
  },
  customerName: {
    type: String,
    trim: true,
  },
  customerPhone: {
    type: String,
    trim: true,
  },
  customerEmail: {
    type: String,
    trim: true,
  },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Customer",
    default: null,
  },
  status: {
    type: String,
    enum: [
      "pending",
      "confirmed",
      "preparing",
      "waiting_ship",
      "shipping",
      "completed",
      "returned",
      "cancelled",
    ],
    default: "pending",
  },
  paymentMethod: {
    type: String,
    enum: ["cash", "card", "transfer", "momo"],
    default: "cash",
  },
  paymentStatus: {
    type: String,
    enum: ["unpaid", "paid"],
    default: "unpaid",
  },
  notes: {
    type: String,
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Order", OrderSchema);
