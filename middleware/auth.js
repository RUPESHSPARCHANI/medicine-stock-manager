const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "pharmacy_secret_key_123";

// Authentication middleware: checks if a valid JWT token is sent
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Token must be sent in the header as: Authorization: Bearer <token>
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Access denied. No token provided." });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // Save logged-in user info for the next middleware/controller
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
};

// Authorization middleware: checks if the logged-in user is an admin
const isAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Only admin can do this." });
  }
  next();
};

module.exports = {
  authenticate,
  isAdmin,
};
