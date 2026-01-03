const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const RideRequest = require("../models/RideRequest");
const Ride = require("../models/Ride");

// Passenger requests a ride
router.post("/rides/:rideId/request", auth, async (req, res) => {
  const { rideId } = req.params;
  const passengerId = req.userId;

  const ride = await Ride.findById(rideId);
  if (!ride) return res.status(404).json({ message: "Ride not found" });

  if (ride.driverId.toString() === passengerId)
    return res.status(400).json({ message: "Driver cannot request own ride" });

  const existingRequest = await RideRequest.findOne({ rideId, passengerId });
  if (existingRequest)
    return res.status(400).json({ message: "Already requested this ride" });

  const request = await RideRequest.create({ rideId, passengerId, status: "PENDING" });
  res.status(201).json(request);
});

// Driver views all pending requests for their ride

router.get("/rides/:rideId/requests", auth, async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.rideId);
    if (!ride) return res.status(404).json({ message: "Ride not found" });

    if (ride.driverId.toString() !== req.userId)
      return res.status(403).json({ message: "Not your ride" });

    const requests = await RideRequest.find({ rideId: ride._id, status: "PENDING" });
    res.json(requests);
  } catch (err) {
    console.error("Error fetching ride requests:", err);
    res.status(500).json({ message: "Server error" });
  }
});


// Driver accepts or rejects a request
router.put("/requests/:requestId", auth, async (req, res) => {
  const { requestId } = req.params;
  const { action } = req.body;

  const request = await RideRequest.findById(requestId);
  if (!request) return res.status(404).json({ message: "Request not found" });

  const ride = await Ride.findById(request.rideId);
  if (ride.driverId.toString() !== req.userId)
    return res.status(403).json({ message: "Not your ride" });

  if (action === "ACCEPT") {
    request.status = "ACCEPTED";
    ride.availableSeats -= 1;
    await ride.save();
  } else if (action === "REJECT") {
    request.status = "REJECTED";
  } else {
    return res.status(400).json({ message: "Invalid action" });
  }

  await request.save();
  res.json(request);
});

module.exports = router;
