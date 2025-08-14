import express from "express";
import { authenticate } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";
import Store from "../models/Store.js";
import Rating from "../models/Rating.js";
import sequelize from "../config/db.js";

const router = express.Router();

// ✅ View & search all stores
// router.get("/stores", authenticate, authorize("USER", "ADMIN"), async (req, res) => {
//   try {
//     const { name, address } = req.query;
//     const filters = {};

//     if (name) filters.name = name;
//     if (address) filters.address = address;

//     const stores = await Store.findAll({ where: filters });
//     res.json(stores);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching stores", error: err.message });
//   }
// });

// / ✅ View & search all stores with average rating + user’s rating + sorting
router.get("/stores", authenticate, authorize("USER", "ADMIN"), async (req, res) => {
  try {
    const { name, address, sortBy = "id", order = "ASC" } = req.query;
    const filters = {};

    if (name) filters.name = name;
    if (address) filters.address = address;

    const stores = await Store.findAll({
      where: filters,
      order: [[sortBy, order]],
      attributes: {
        include: [
          // Average rating for each store
          [
            sequelize.literal(`(
              SELECT AVG("rating")
              FROM "Ratings"
              WHERE "Ratings"."storeId" = "Store"."id"
            )`),
            "averageRating"
          ],
          // Current logged-in user's rating for each store
          [
            sequelize.literal(`(
              SELECT "rating"
              FROM "Ratings"
              WHERE "Ratings"."storeId" = "Store"."id"
              AND "Ratings"."userId" = ${req.user.id}
            )`),
            "userRating"
          ]
        ]
      }
    });

    res.json(stores);
  } catch (err) {
    res.status(500).json({ message: "Error fetching stores", error: err.message });
  }
});

// ✅ Submit a rating
router.post("/stores/:storeId/rate", authenticate, authorize("USER", "ADMIN"), async (req, res) => {
  try {
    const { storeId } = req.params;
    const { rating } = req.body;

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }

    // Check if rating already exists for this store by this user
    const existingRating = await Rating.findOne({
      where: { storeId, userId: req.user.id }
    });

    if (existingRating) {
      return res.status(400).json({ message: "You have already rated this store. Use update endpoint instead." });
    }

    const newRating = await Rating.create({
      storeId,
      userId: req.user.id,
      rating
    });

    res.status(201).json({ message: "Rating submitted successfully", rating: newRating });
  } catch (err) {
    res.status(500).json({ message: "Error submitting rating", error: err.message });
  }
});

// ✅ Update an existing rating
router.put("/stores/:storeId/rate", authenticate, authorize("USER", "ADMIN"), async (req, res) => {
  try {
    const { storeId } = req.params;
    const { rating } = req.body;

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }

    const existingRating = await Rating.findOne({
      where: { storeId, userId: req.user.id }
    });

    if (!existingRating) {
      return res.status(404).json({ message: "You have not rated this store yet" });
    }

    existingRating.rating = rating;
    await existingRating.save();

    res.json({ message: "Rating updated successfully", rating: existingRating });
  } catch (err) {
    res.status(500).json({ message: "Error updating rating", error: err.message });
  }
});

export default router;
