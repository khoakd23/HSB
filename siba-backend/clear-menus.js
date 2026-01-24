import mongoose from "mongoose";
import dotenv from "dotenv";
import Menu from "./models/Menu.js";

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(
      process.env.MONGO_URI || "mongodb://localhost:27017/siba",
    );
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

const clearAllMenus = async () => {
  try {
    const result = await Menu.deleteMany({});
    console.log(`Deleted ${result.deletedCount} menu items`);
  } catch (error) {
    console.error("Error deleting menus:", error);
  } finally {
    mongoose.connection.close();
  }
};

connectDB().then(() => {
  clearAllMenus();
});
