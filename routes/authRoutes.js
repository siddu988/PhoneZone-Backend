// backend/routes/authRoutes.js
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const { registerValidation, loginValidation } = require("../validators/authValidator");
const validate = require("../middleware/validate");

const router = express.Router();

// helper: create JWT
const createToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

/**
 * POST /api/auth/register
 * body: { name, email, password }
 */
router.post("/register", registerValidation, validate, async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // existing validations via express-validator already check required fields,
    // but keep a defensive check here
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // already exists?
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already in use" });
    }

    // hash password
    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashed,
    });

    const token = createToken(user._id);

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      token,
    });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/**
 * POST /api/auth/login
 * body: { email, password }
 */
router.post("/login", loginValidation, validate, async (req, res) => {
  try {
    const { email, password } = req.body;

    // find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = createToken(user._id);

    res.json({
      message: "Login successful",
      user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role, // ⭐ ADD THIS

      },
      token,
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// middleware to protect routes
const authMiddleware = async (req, res, next) => {
  try {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("-password");
    if (!user) return res.status(401).json({ message: "User not found" });

    req.user = user; // attach to request
    next();
  } catch (err) {
    console.error("Auth middleware error:", err);
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

/**
 * GET /api/auth/me
 * headers: Authorization: Bearer TOKEN
 */
router.get("/me", authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

/**
 * PUT /api/auth/address
 * body: { line1, city, state, pincode }
 * headers: Authorization: Bearer TOKEN
 */
router.put("/address", authMiddleware, async (req, res) => {
  try {
    const { line1, city, state, pincode } = req.body;

    // attach address object and save user document
    req.user.address = { line1, city, state, pincode };
    await req.user.save();

    res.json({
      message: "Address updated",
      address: req.user.address,
    });
  } catch (err) {
    console.error("Update address error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
