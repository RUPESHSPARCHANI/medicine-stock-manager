const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { users, getNextUserId } = require("../data/store");

const JWT_SECRET = process.env.JWT_SECRET || "pharmacy_secret_key_123";

// 1. Register a new user (admin or staff)
const register = async (req, res, next) => {
  try {
    const name = req.body.name.trim();
    const email = req.body.email.trim().toLowerCase();
    const { password, role } = req.body;

    // Check if a user with this email already exists
    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: "Email is already registered." });
    }

    // Hash the password before saving (10 salt rounds)
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user object (default role is 'staff' if not given)
    const newUser = {
      id: getNextUserId(),
      name,
      email,
      password: hashedPassword,
      role: role || "staff",
    };

    users.push(newUser);

    res.status(201).json({
      message: "User registered successfully.",
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

// 2. Login an existing user and return a JWT token
const login = async (req, res, next) => {
  try {
    const email = req.body.email.trim().toLowerCase();
    const { password } = req.body;

    // Find user by email
    const user = users.find((u) => u.email === email);
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    // Compare entered password with saved hashed password
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    // Generate JWT token containing user id, email, and role
    const token = jwt.sign(
      {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login successful.",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
};
