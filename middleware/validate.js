// Validation middleware: checks if the user sent proper input data

const MAX_STOCK = 10000;
const MAX_PRICE = 100000;

const isRealNumber = (value) =>
  value !== undefined &&
  value !== null &&
  value !== "" &&
  typeof value !== "boolean" &&
  Number.isFinite(Number(value));

const validateRegister = (req, res, next) => {
  const { name, email, password, role } = req.body;

  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ message: "Valid name is required." });
  }

  if (name.trim().length > 100) {
    return res.status(400).json({ message: "Name must be 100 characters or fewer." });
  }

  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({ message: "Valid email address is required." });
  }

  if (typeof password !== "string" || password.length < 6 || password.length > 100) {
    return res.status(400).json({ message: "Password must be between 6 and 100 characters." });
  }

  if (role !== undefined && role !== "admin" && role !== "staff") {
    return res.status(400).json({ message: "Role must be either 'admin' or 'staff'." });
  }

  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  next();
};

const validateMedicineId = (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Invalid medicine ID." });
  }
  next();
};

const validateMedicine = (req, res, next) => {
  const { name, category, price, quantity } = req.body;

  if (typeof name !== "string" || !name.trim() || typeof category !== "string" || !category.trim()) {
    return res.status(400).json({
      message: "Medicine name and category are required.",
    });
  }

  if (name.trim().length > 100 || category.trim().length > 100) {
    return res.status(400).json({
      message: "Name and category must be 100 characters or fewer.",
    });
  }

  if (!isRealNumber(price) || Number(price) < 0 || Number(price) > MAX_PRICE) {
    return res.status(400).json({
      message: `Price must be a number between 0 and ${MAX_PRICE}.`,
    });
  }

  if (
    !isRealNumber(quantity) ||
    !Number.isInteger(Number(quantity)) ||
    Number(quantity) < 0 ||
    Number(quantity) > MAX_STOCK
  ) {
    return res.status(400).json({
      message: `Stock quantity must be a whole number between 0 and ${MAX_STOCK}.`,
    });
  }

  next();
};

const validateStock = (req, res, next) => {
  const { quantity } = req.body;

  if (
    !isRealNumber(quantity) ||
    !Number.isInteger(Number(quantity)) ||
    Number(quantity) < 0 ||
    Number(quantity) > MAX_STOCK
  ) {
    return res.status(400).json({
      message: `Stock quantity must be a whole number between 0 and ${MAX_STOCK}.`,
    });
  }

  next();
};

module.exports = {
  MAX_STOCK,
  MAX_PRICE,
  validateRegister,
  validateLogin,
  validateMedicineId,
  validateMedicine,
  validateStock,
};
