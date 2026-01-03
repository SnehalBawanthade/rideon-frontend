import API from "./axios";

export const requestRide = (rideId) =>
  API.post(`/api/requests/${rideId}`);

export const getRideRequests = (rideId) =>
  API.get(`/api/requests/ride/${rideId}`);

export const respondToRequest = (requestId, action) =>
  API.post(`/api/requests/respond/${requestId}`, { action });

export const getMyRequests = () => API.get("/api/requests/my-requests");
