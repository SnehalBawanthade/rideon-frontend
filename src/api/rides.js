import API from "./axios";

// Create ride (Driver)
export const createRide = (data) => API.post("/api/rides", data);

// Get all rides
export const getRides = () => API.get("/api/rides");

// Search rides
export const searchRides = (query) =>
  API.get("/api/rides/search", { params: query });

// Get my rides (driver)
export const getMyRides = () => API.get("/api/rides/my-rides");

// Get ride by ID
export const getRideById = (rideId) => API.get(`/api/rides/${rideId}`);