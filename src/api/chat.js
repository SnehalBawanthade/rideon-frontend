import API from "./axios";

export const getChatMessages = (rideId) => API.get(`/api/chat/${rideId}`);


