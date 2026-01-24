import mongoose from "mongoose";

const bannerSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  localImage: {
    type: String,
    default: null, // Path to local uploaded image
  },
  link: {
    type: String,
    default: "",
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  displayOnHome: {
    type: Boolean,
    default: true, // Control display on home page
  },
  order: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Banner", bannerSchema);
