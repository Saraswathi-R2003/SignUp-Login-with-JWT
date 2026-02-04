require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const authRoutes = require("./routes/auth.routes");

const app = express();
const PORT = process.env.PORT || 5000;

// ---------------- Middleware ----------------
app.use(express.json());

// ---------------- MongoDB Atlas Connection ----------------
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Atlas connected"))
  .catch((err) => console.error(" MongoDB error:", err.message));

// ---------------- Routes ----------------
app.use("/api/auth", authRoutes);

// ---------------- Test Route ----------------
app.get("/", (req, res) => {
  res.send("Athletics Backend Running");
});

// ---------------- Start Server ----------------
app.listen(PORT, () => {
  console.log(`\nServer running at http://localhost:${PORT}`);

  console.log("\nAvailable API Endpoints:");
  console.log("POST  /api/auth/register");
  console.log("GET   /api/auth/verify/:token");
  console.log("POST  /api/auth/login");
});
