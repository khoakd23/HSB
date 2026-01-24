import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/database.js";

import adminRoutes from "./routes/adminRoutes.js";
import menuRoutes from "./routes/menuRoutes.js";
import warehouseRoutes from "./routes/warehouseRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";
import promoCodeRoutes from "./routes/promoCodeRoutes.js";
import newsRoutes from "./routes/newsRoutes.js";
import statsRoutes from "./routes/statsRoutes.js";
import branchRoutes from "./routes/branchRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import feedbackRoutes from "./routes/feedbackRoutes.js";
import bannerRoutes from "./routes/bannerRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
connectDB();

app.use("/api/admin", adminRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/warehouse", warehouseRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/customer", customerRoutes);
app.use("/api/promocode", promoCodeRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/branch", branchRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/banner", bannerRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ message: "Server is running" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
