require("dotenv").config();
const express = require("express");
const cors = require("cors");

const logger = require("./middleware/logger");
const { notFound, errorHandler } = require("./middleware/errorHandler");
const authRoutes = require("./routes/authRoutes");
const medicineRoutes = require("./routes/medicineRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// 1. Built-in & global middleware (registered BEFORE routes)
app.use(cors());
app.use(express.json()); // Reads JSON request body
app.use(logger);         // Logs every incoming request

// Simple health check route
app.get("/", (req, res) => {
  res.json({ message: "Pharmacy Inventory Management API is running." });
});

// 2. API Routes
app.use("/api/auth", authRoutes);
app.use("/api/medicines", medicineRoutes);

// 3. Error-handling middleware (registered AFTER routes)
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
