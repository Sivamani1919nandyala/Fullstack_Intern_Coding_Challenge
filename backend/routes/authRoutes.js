import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { body, validationResult } from "express-validator";
import User from "../models/User.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

// ✅ Signup
router.post(
  "/signup",
  [
    body("name").isLength({ min: 20, max: 60 }).withMessage("Name must be 20-60 characters"),
    body("email").isEmail().withMessage("Invalid email"),
    body("address").isLength({ max: 400 }).withMessage("Address max 400 characters"),
    body("password")
      .isLength({ min: 8, max: 16 })
      .matches(/[A-Z]/).withMessage("Password must have at least 1 uppercase")
      .matches(/[!@#$%^&*]/).withMessage("Password must have at least 1 special char"),
    body("role").optional().isIn(["ADMIN", "USER", "OWNER"]).withMessage("Invalid role")
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
      const { name, email, address, password, role } = req.body;

      // Check if user exists
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) return res.status(400).json({ message: "Email already registered" });

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create user
      const newUser = await User.create({
        name,
        email,
        address,
        password: hashedPassword,
        role: role || "USER"
      });

      res.status(201).json({ message: "User registered successfully", user: newUser });
    } catch (err) {
      res.status(500).json({ message: "Server error", error: err.message });
    }
  }
);

// ✅ Login
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Invalid email"),
    body("password").notEmpty().withMessage("Password is required")
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
      const { email, password } = req.body;

      // Find user
      const user = await User.findOne({ where: { email } });
      if (!user) return res.status(404).json({ message: "User not found" });

      // Compare password
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

      // Generate token
      const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );

      res.json({ message: "Login successful", token, userId: user.id,
        role: user.role });
    } catch (err) {
      res.status(500).json({ message: "Server error", error: err.message });
    }
  }
);


// ✅ Update password for logged-in user
router.put("/update-password", authenticate, async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const user = await User.findByPk(req.user.id);

    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) return res.status(400).json({ message: "Old password is incorrect" });

    // Validate new password format
    if (!newPassword.match(/[A-Z]/) || !newPassword.match(/[!@#$%^&*]/) || newPassword.length < 8 || newPassword.length > 16) {
      return res.status(400).json({ message: "New password must meet requirements" });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.json({ message: "Password updated successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error updating password", error: err.message });
  }
});
export default router;
