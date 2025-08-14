import express from "express";
import { authenticate } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";
import Store from "../models/Store.js";
import Rating from "../models/Rating.js";
import User from "../models/User.js";

const router = express.Router();

// ✅ Get all ratings for the owner's store
router.get("/ratings", authenticate, authorize("OWNER"), async (req, res) => {
  try {
    // Find store belonging to this owner
    const store = await Store.findOne({ where: { ownerId: req.user.id } });
    if (!store) return res.status(404).json({ message: "Store not found for this owner" });

    // Fetch all ratings for this store, include user details
    const ratings = await Rating.findAll({
      where: { storeId: store.id },
      include: [{ model: User, attributes: ["name", "email"] }]
    });

    res.json({ store: store.name, ratings });
  } catch (err) {
    res.status(500).json({ message: "Error fetching ratings", error: err.message });
  }
});

// ✅ Get average rating for the owner's store
router.get("/average-rating", authenticate, authorize("OWNER"), async (req, res) => {
  try {
    const store = await Store.findOne({ where: { ownerId: req.user.id } });
    if (!store) return res.status(404).json({ message: "Store not found for this owner" });

    const ratings = await Rating.findAll({ where: { storeId: store.id } });

    if (ratings.length === 0) {
      return res.json({ store: store.name, averageRating: 0 });
    }

    const avg = ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length;

    res.json({ store: store.name, averageRating: avg.toFixed(2) });
  } catch (err) {
    res.status(500).json({ message: "Error calculating average rating", error: err.message });
  }
});

export default router;
