// server.js
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

// Load .env
dotenv.config();

// Routes
const authRoutes = require("./routes/authRoutes");
const ticketRoutes = require("./routes/ticketRoutes");
const productRoutes = require("./routes/productRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const orderRoutes = require("./routes/orderRoutes");
const helpRoutes = require("./routes/helpRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const razorpayRoutes = require("./routes/razorpayRoutes");
const seedRoutes = require("./routes/seedProducts");
const wishlistRoutes = require("./routes/wishlistRoutes");
const adminProductRoutes = require("./routes/adminProductRoutes");

const app = express();

// -----------------------------
// ⭐ CORS FIX (supports local + deployed frontend)
// -----------------------------
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      process.env.CLIENT_URL, // example → https://phonezone.vercel.app
    ],
    credentials: true,
  })
);

app.use(express.json());

// -----------------------------
// ⭐ MongoDB Connection
// -----------------------------
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("❌ MONGO_URI missing in .env");
  process.exit(1);
}

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });

// -----------------------------
// Test Route
// -----------------------------
app.get("/", (req, res) => {
  res.send("PhoneZone backend is running ✅");
});

// -----------------------------
// API Routes
// -----------------------------
app.use("/api/tickets", ticketRoutes);
app.use("/api", seedRoutes);

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/help", helpRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/razorpay", razorpayRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/admin/products", adminProductRoutes);

// -----------------------------
// 404 Fallback
// -----------------------------
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// -----------------------------
// ⭐ START SERVER
// IMPORTANT → Removed "127.0.0.1"
// Required for Render deployment
// -----------------------------
const PORT = process.env.PORT || 5000;

// ❌ Wrong: app.listen(PORT, "127.0.0.1")
// ✔ Correct:
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
