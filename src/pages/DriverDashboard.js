import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getMyRides } from "../api/rides";
import Navbar from "../components/navbar";
import "../styles/dashboard.css";

const DriverDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchRides = async () => {
      try {
        const res = await getMyRides();
        setRides(res.data);
      } catch (err) {
        console.error("Failed to fetch rides:", err);
        alert("Failed to fetch your rides");
      } finally {
        setLoading(false);
      }
    };

    fetchRides();
  }, [user, navigate]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="rides-page" style={{ textAlign: "center", padding: "50px" }}>
          <p>Loading your rides...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="rides-page">
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <h2>My Rides</h2>
          <button
            onClick={() => navigate("/create-ride")}
            style={{
              padding: "8px 16px",
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "14px"
            }}
          >
            + Create New Ride
          </button>
        </div>

        {rides.length === 0 ? (
          <div style={{ textAlign: "center", padding: "50px" }}>
            <p style={{ fontSize: "18px", marginBottom: "20px" }}>You haven't created any rides yet.</p>
            <button
              onClick={() => navigate("/create-ride")}
              style={{
                padding: "8px 16px",
                backgroundColor: "#4CAF50",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                fontSize: "14px"
              }}
            >
              Create Your First Ride
            </button>
          </div>
        ) : (
          <div className="ride-list">
            {rides.map((ride) => (
              <div key={ride._id} className="ride-card">
                <div className="ride-info">
                  <p className="city-emoji">
                    <strong>{ride.source.city} → {ride.destination.city}</strong>
                  </p>
                  <p className="date-emoji">{new Date(ride.date).toLocaleDateString()}</p>
                  <p className="time-emoji">{ride.time}</p>
                  <p className="seats-emoji">{ride.availableSeats} / {ride.totalSeats} seats available</p>
                  <p className="price-emoji">₹{ride.pricePerSeat} per seat</p>
                  <p style={{ marginTop: "10px", padding: "5px 10px", backgroundColor: ride.status === "OPEN" ? "#e8f5e9" : "#ffebee", borderRadius: "5px", display: "inline-block" }}>
                    Status: {ride.status}
                  </p>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <button
                    onClick={() => navigate(`/driver/rides/${ride._id}/requests`)}
                    style={{
                      padding: "8px 16px",
                      backgroundColor: "#2196F3",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                      fontSize: "14px"
                    }}
                  >
                    View Requests
                  </button>
                  <button
                    onClick={() => navigate(`/chat/${ride._id}`)}
                    style={{
                      padding: "8px 16px",
                      backgroundColor: "#FF9800",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                      fontSize: "14px"
                    }}
                  >
                    Open Chat
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default DriverDashboard;

