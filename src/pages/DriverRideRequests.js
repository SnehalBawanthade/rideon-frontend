import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getRideRequests, respondToRequest } from "../api/requests";
import { getRideById } from "../api/rides";
import Navbar from "../components/navbar";

const DriverRideRequests = () => {
  const { rideId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [ride, setRide] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const loadData = async () => {
      try {
        const [requestsRes, rideRes] = await Promise.all([
          getRideRequests(rideId),
          getRideById(rideId)
        ]);
        setRequests(requestsRes.data);
        setRide(rideRes.data);
      } catch (err) {
        console.error("Failed to load data:", err);
        alert(err.response?.data?.message || "Failed to load requests");
        navigate("/driver/dashboard");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [rideId, user, navigate]);

  const handleAction = async (requestId, action) => {
    try {
      setProcessingId(requestId);
      await respondToRequest(requestId, action);
      alert(`Request ${action === "ACCEPT" ? "accepted" : "rejected"} successfully!`);
      
      // Reload requests
      const res = await getRideRequests(rideId);
      setRequests(res.data);
      
      // Reload ride to get updated seat count
      const rideRes = await getRideById(rideId);
      setRide(rideRes.data);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to process request");
    } finally {
      setProcessingId(null);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ padding: "50px", textAlign: "center" }}>
          <p>Loading requests...</p>
        </div>
      </>
    );
  }

  if (!ride) {
    return (
      <>
        <Navbar />
        <div style={{ padding: "50px", textAlign: "center" }}>
          <p>Ride not found</p>
          <button onClick={() => navigate("/driver/dashboard")}>Go Back</button>
        </div>
      </>
    );
  }

  const pendingRequests = requests.filter(r => r.status === "PENDING");
  const acceptedRequests = requests.filter(r => r.status === "ACCEPTED");
  const rejectedRequests = requests.filter(r => r.status === "REJECTED");

  return (
    <>
      <Navbar />
      <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
        <button
          onClick={() => navigate("/driver/dashboard")}
          style={{
            marginBottom: "20px",
            padding: "6px 12px",
            backgroundColor: "#f5f5f5",
            border: "1px solid #ddd",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "14px"
          }}
        >
          ← Back to Dashboard
        </button>

        <div style={{ marginBottom: "30px", padding: "20px", backgroundColor: "#f9f9f9", borderRadius: "10px" }}>
          <h2>Ride Details</h2>
          <p><strong>Route:</strong> {ride.source.city} → {ride.destination.city}</p>
          <p><strong>Date:</strong> {new Date(ride.date).toLocaleDateString()}</p>
          <p><strong>Time:</strong> {ride.time}</p>
          <p><strong>Available Seats:</strong> {ride.availableSeats} / {ride.totalSeats}</p>
          <p><strong>Price per Seat:</strong> ₹{ride.pricePerSeat}</p>
        </div>

        <h2>Ride Requests ({requests.length})</h2>

        {pendingRequests.length > 0 && (
          <div style={{ marginBottom: "30px" }}>
            <h3 style={{ color: "#FF9800", marginBottom: "15px" }}>Pending Requests ({pendingRequests.length})</h3>
            {pendingRequests.map((req) => (
              <div
                key={req._id}
                style={{
                  border: "2px solid #FF9800",
                  borderRadius: "10px",
                  padding: "20px",
                  marginBottom: "15px",
                  backgroundColor: "#fffbf0"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <p><strong>👤 {req.passengerId.name}</strong></p>
                    <p style={{ color: "#666" }}>📧 {req.passengerId.email}</p>
                    <p style={{ color: "#666", fontSize: "14px" }}>
                      Requested: {new Date(req.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <button
                      onClick={() => handleAction(req._id, "ACCEPT")}
                      disabled={processingId === req._id || ride.availableSeats === 0}
                      style={{
                        padding: "6px 12px",
                        backgroundColor: ride.availableSeats === 0 ? "#ccc" : "#4CAF50",
                        color: "white",
                        border: "none",
                        borderRadius: "5px",
                        cursor: ride.availableSeats === 0 ? "not-allowed" : "pointer",
                        fontSize: "14px"
                      }}
                    >
                      {processingId === req._id ? "Processing..." : "✅ Accept"}
                    </button>
                    <button
                      onClick={() => handleAction(req._id, "REJECT")}
                      disabled={processingId === req._id}
                      style={{
                        padding: "6px 12px",
                        backgroundColor: "#f44336",
                        color: "white",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer",
                        fontSize: "14px"
                      }}
                    >
                      {processingId === req._id ? "Processing..." : "❌ Reject"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {acceptedRequests.length > 0 && (
          <div style={{ marginBottom: "30px" }}>
            <h3 style={{ color: "#4CAF50", marginBottom: "15px" }}>Accepted Requests ({acceptedRequests.length})</h3>
            {acceptedRequests.map((req) => (
              <div
                key={req._id}
                style={{
                  border: "2px solid #4CAF50",
                  borderRadius: "10px",
                  padding: "20px",
                  marginBottom: "15px",
                  backgroundColor: "#f1f8f4"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <p><strong>👤 {req.passengerId.name}</strong></p>
                    <p style={{ color: "#666" }}>📧 {req.passengerId.email}</p>
                  </div>
                  <button
                    onClick={() => navigate(`/chat/${rideId}`)}
                    style={{
                      padding: "6px 12px",
                      backgroundColor: "#FF9800",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                      fontSize: "14px"
                    }}
                  >
                    💬 Chat
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {rejectedRequests.length > 0 && (
          <div style={{ marginBottom: "30px" }}>
            <h3 style={{ color: "#999", marginBottom: "15px" }}>Rejected Requests ({rejectedRequests.length})</h3>
            {rejectedRequests.map((req) => (
              <div
                key={req._id}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "10px",
                  padding: "20px",
                  marginBottom: "15px",
                  backgroundColor: "#f9f9f9",
                  opacity: 0.7
                }}
              >
                <p><strong>👤 {req.passengerId.name}</strong></p>
                <p style={{ color: "#666" }}>📧 {req.passengerId.email}</p>
              </div>
            ))}
          </div>
        )}

        {requests.length === 0 && (
          <div style={{ textAlign: "center", padding: "50px" }}>
            <p style={{ fontSize: "18px" }}>No requests for this ride yet.</p>
          </div>
        )}
      </div>
    </>
  );
};

export default DriverRideRequests;

