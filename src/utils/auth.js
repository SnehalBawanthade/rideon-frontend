// frontend/src/utils/auth.js

// Get logged-in user info from JWT stored in localStorage
export const getUser = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    // Decode JWT payload (without verifying signature)
    const payload = JSON.parse(atob(token.split(".")[1]));
    return { _id: payload.id, name: payload.name, email: payload.email };
  } catch (err) {
    console.error("Failed to parse token", err);
    return null;
  }
};
