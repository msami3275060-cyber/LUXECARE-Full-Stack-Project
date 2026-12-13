require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const authRoutes = require("./routes/auth");
const bookingRoutes = require("./routes/bookings");
const orderRoutes = require("./routes/orders");
const contactRoutes = require("./routes/contact");
const adminRoutes = require("./routes/admin");

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "LUXECARE API" }));
app.get("/api/services", (_req, res) => res.json({ services: [
  { name: "Luxury Dry Cleaning", startingPrice: 850 },
  { name: "Expert Alterations", startingPrice: 600 },
  { name: "Bridal Preservation", startingPrice: 5000 },
  { name: "Handbag Restoration", startingPrice: 1500 },
  { name: "Shoe Spa", startingPrice: 900 },
  { name: "Home Textile Care", startingPrice: 1200 }
]}));
app.use("/api/auth", authRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/admin", adminRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || "Something went wrong." });
});

const PORT = process.env.PORT || 5000;
async function start() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/luxecare");
    console.log("MongoDB connected");
    const email = process.env.ADMIN_EMAIL || "admin@luxecare.com";
    const password = process.env.ADMIN_PASSWORD || "ChangeMe123!";
    const exists = await User.findOne({ email });
    if (!exists) {
      const passwordHash = await bcrypt.hash(password, 12);
      await User.create({ name: "LUXECARE Admin", email, passwordHash, role: "admin" });
      console.log(`Seeded admin account: ${email}`);
    }
    app.listen(PORT, () => console.log(`LUXECARE API running on http://localhost:${PORT}`));
  } catch (error) {
    console.error("Could not start API. Is MongoDB running?", error.message);
    process.exit(1);
  }
}
start();
