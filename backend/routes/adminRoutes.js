// import express from "express";
// import { authenticate } from "../middlewares/authMiddleware.js";
// import { authorize } from "../middlewares/roleMiddleware.js";
// import User from "../models/User.js";
// import Store from "../models/Store.js";
// import Rating from "../models/Rating.js";
// import bcrypt from "bcrypt";

// const router = express.Router();

// // ✅ 1. Admin Dashboard Stats
// router.get("/dashboard", authenticate, authorize("ADMIN"), async (req, res) => {
//   try {
//     const totalUsers = await User.count();
//     const totalStores = await Store.count();
//     const totalRatings = await Rating.count();

//     res.json({
//       totalUsers,
//       totalStores,
//       totalRatings
//     });
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching dashboard stats", error: err.message });
//   }
// });

// // ✅ 2. Add New User (Admin can create both admin & normal users)
// router.post("/users", authenticate, authorize("ADMIN"), async (req, res) => {
//   try {
//     const { name, email, address, password, role } = req.body;

//     const hashedPassword = await bcrypt.hash(password, 10);
//     const user = await User.create({
//       name,
//       email,
//       address,
//       password: hashedPassword,
//       role
//     });

//     res.status(201).json({ message: "User created successfully", user });
//   } catch (err) {
//     res.status(500).json({ message: "Error creating user", error: err.message });
//   }
// });

// // ✅ 3. Add New Store
// router.post("/stores", authenticate, authorize("ADMIN"), async (req, res) => {
//   try {
//     const { name, email, address, ownerId } = req.body;

//     const store = await Store.create({
//       name,
//       email,
//       address,
//       ownerId
//     });

//     res.status(201).json({ message: "Store created successfully", store });
//   } catch (err) {
//     res.status(500).json({ message: "Error creating store", error: err.message });
//   }
// });

// // ✅ 4. View All Users (with filters)
// router.get("/users", authenticate, authorize("ADMIN"), async (req, res) => {
//   try {
//     const { name, email, address, role } = req.query;
//     const filters = {};

//     if (name) filters.name = name;
//     if (email) filters.email = email;
//     if (address) filters.address = address;
//     if (role) filters.role = role;

//     const users = await User.findAll({ where: filters });
//     res.json(users);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching users", error: err.message });
//   }
// });

// // ✅ 5. View All Stores (with filters)
// router.get("/stores", authenticate, authorize("ADMIN"), async (req, res) => {
//   try {
//     const { name, email, address } = req.query;
//     const filters = {};

//     if (name) filters.name = name;
//     if (email) filters.email = email;
//     if (address) filters.address = address;

//     const stores = await Store.findAll({ where: filters });
//     res.json(stores);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching stores", error: err.message });
//   }
// });

// export default router;


import express from "express";
import { authenticate } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";
import User from "../models/User.js";
import Store from "../models/Store.js";
import Rating from "../models/Rating.js";
import bcrypt from "bcrypt";
import sequelize from "../config/db.js";


const router = express.Router();

// ✅ Dashboard stats
router.get("/dashboard", authenticate, authorize("ADMIN"), async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();

    res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    res.status(500).json({ message: "Error fetching dashboard stats", error: err.message });
  }
});

// ✅ Create new user
router.post("/users", authenticate, authorize("ADMIN"), async (req, res) => {
  try {
    const { name, email, address, password, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({ name, email, address, password: hashedPassword, role });
    res.status(201).json({ message: "User created successfully", user });
  } catch (err) {
    res.status(500).json({ message: "Error creating user", error: err.message });
  }
});

// ✅ Create new store
router.post("/stores", authenticate, authorize("ADMIN"), async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;
    const store = await Store.create({ name, email, address, ownerId });
    res.status(201).json({ message: "Store created successfully", store });
  } catch (err) {
    res.status(500).json({ message: "Error creating store", error: err.message });
  }
});

// ✅ View all users with filters + sorting
router.get("/users", authenticate, authorize("ADMIN"), async (req, res) => {
  try {
    const { name, email, address, role, sortBy = "id", order = "ASC" } = req.query;
    const filters = {};

    if (name) filters.name = name;
    if (email) filters.email = email;
    if (address) filters.address = address;
    if (role) filters.role = role;

    const users = await User.findAll({ where: filters, order: [[sortBy, order]] });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Error fetching users", error: err.message });
  }
});

// // ✅ View all stores with filters + sorting
// router.get("/stores", authenticate, authorize("ADMIN"), async (req, res) => {
//   try {
//     const { name, email, address, sortBy = "id", order = "ASC" } = req.query;
//     const filters = {};

//     if (name) filters.name = name;
//     if (email) filters.email = email;
//     if (address) filters.address = address;

//     const stores = await Store.findAll({
//       where: filters,
//       order: [[sortBy, order]],
//       include: [{ model: User, as: "owner", attributes: ["name"] }]
//     });

//     res.json(stores);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching stores", error: err.message });
//   }
// });

// ✅ View all stores with filters + sorting + average rating
router.get("/stores", authenticate, authorize("ADMIN"), async (req, res) => {
  try {
    const { name, email, address, sortBy = "id", order = "ASC" } = req.query;
    const filters = {};

    if (name) filters.name = name;
    if (email) filters.email = email;
    if (address) filters.address = address;

    const stores = await Store.findAll({
      where: filters,
      order: [[sortBy, order]],
      include: [{ model: User, as: "owner", attributes: ["name"] }],
      attributes: {
        include: [
          [
            sequelize.literal(`(
              SELECT AVG("rating")
              FROM "Ratings"
              WHERE "Ratings"."storeId" = "Store"."id"
            )`),
            "averageRating"
          ]
        ]
      }
    });

    res.json(stores);
  } catch (err) {
    res.status(500).json({ message: "Error fetching stores", error: err.message });
  }
});


// ✅ Get single user details with store rating if OWNER
router.get("/users/:id", authenticate, authorize("ADMIN"), async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      include: [{ model: Store, as: "Store" }]
    });

    if (!user) return res.status(404).json({ message: "User not found" });

    let storeRatings = null;
    if (user.role === "OWNER" && user.Store) {
      const avgRating = await Rating.findOne({
        where: { storeId: user.Store.id },
        attributes: [[sequelize.fn("AVG", sequelize.col("rating")), "averageRating"]]
      });
      storeRatings = avgRating?.dataValues?.averageRating || null;
    }

    res.json({ user, storeRatings });
  } catch (err) {
    res.status(500).json({ message: "Error fetching user details", error: err.message });
  }
});

export default router;
