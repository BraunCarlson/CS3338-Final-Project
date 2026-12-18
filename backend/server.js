
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the CPIS API",
    status: "Server is running"
  });
});

// API health route
app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    application: "Crane / Plush Inventory System"
  });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`CPIS backend running on port ${PORT}`);
});
