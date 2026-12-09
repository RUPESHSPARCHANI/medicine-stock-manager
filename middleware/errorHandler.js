// 404 Not Found handler
const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.status = 404;
  next(error);
};

// Global error-handling middleware
const errorHandler = (err, req, res, next) => {
  console.error("Error:", err.message);
  const statusCode = err.status || 500;
  res.status(statusCode).json({
    message: err.message || "Internal server error",
  });
};

module.exports = {
  notFound,
  errorHandler,
};
