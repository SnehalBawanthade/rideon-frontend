const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  createRide,
  getAllRides,
  searchRides,
  getRideById,
} = require("../controllers/rideController");

// Create ride (driver only)
router.post("/", auth, createRide);

// Search rides (requires login now)
router.get("/search", auth, searchRides);

// Get ride by ID
router.get("/:id", getRideById);

module.exports = router;
