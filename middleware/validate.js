// Validation middleware: checks if the user sent proper input data

const validateRegister = (req, res, next) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email, and password are required." });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters long." });
  }

  if (role && role !== "admin" && role !== "staff") {
    return res.status(400).json({ message: "Role must be either 'admin' or 'staff'." });
  }

  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  next();
};

const validateMedicine = (req, res, next) => {
  const { name, category, price, quantity } = req.body;

  if (!name || !category || price === undefined || quantity === undefined) {
    return res.status(400).json({
      message: "Name, category, price, and quantity are required.",
    });
  }

  if (isNaN(Number(price)) || Number(price) < 0) {
    return res.status(400).json({ message: "Price must be a valid non-negative number." });
  }

  if (isNaN(Number(quantity)) || Number(quantity) < 0) {
    return res.status(400).json({ message: "Quantity must be a valid non-negative number." });
  }

  next();
};

const validateStock = (req, res, next) => {
  const { quantity } = req.body;

  if (quantity === undefined || quantity === "" || isNaN(Number(quantity)) || Number(quantity) < 0) {
    return res.status(400).json({ message: "Quantity must be a valid non-negative number." });
  }

  next();
};

module.exports = {
  validateRegister,
  validateLogin,
  validateMedicine,
  validateStock,
};
