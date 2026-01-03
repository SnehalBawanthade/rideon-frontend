import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getMyRequests } from "../api/requests";
import Navbar from "../components/navbar";

const MyBookings = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchBookings = async () => {
      try {
        const res = await getMyRequests();
        setBookings(res.data);
      } catch (err) {
        console.error("Failed to fetch bookings:", err);
        alert("Failed to load your bookings");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user, navigate]);

  const getStatusColor = (status) => {
    switch (status) {
      case "ACCEPTED":
        return { bg: "#e8f5e9", border: "#4CAF50", text: "#2e7d32" };
      case "PENDING":
        return { bg: "#fff3e0", border: "#FF9800", text: "#e65100" };
      case "REJECTED":
        return { bg: "#ffebee", border: "#f44336", text: "#c62828" };
      default:
        return { bg: "#f5f5f5", border: "#9e9e9e", text: "#616161" };
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ padding: "50px", textAlign: "center" }}>
          <p>Loading your bookings...</p>
        </div>
      </>
    );
  }

  const acceptedBookings = bookings.filter(b => b.status === "ACCEPTED");
  const pendingBookings = bookings.filter(b => b.status === "PENDING");
  const rejectedBookings = bookings.filter(b => b.status === "REJECTED");

  return (
    <>
      <Navbar />
      <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
        <h2 style={{ marginBottom: "30px", textAlign: "center" }}>My Bookings</h2>

        {bookings.length === 0 ? (
          <div style={{ textAlign: "center", padding: "50px" }}>
            <p style={{ fontSize: "18px", marginBottom: "20px" }}>You haven't booked any rides yet.</p>
            <button
              onClick={() => navigate("/rides")}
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
              Browse Rides
            </button>
          </div>
        ) : (
          <>
            {pendingBookings.length > 0 && (
              <div style={{ marginBottom: "30px" }}>
                <h3 style={{ color: "#FF9800", marginBottom: "15px" }}>Pending Requests ({pendingBookings.length})</h3>
                {pendingBookings.map((booking) => {
                  const statusStyle = getStatusColor(booking.status);
                  const ride = booking.rideId;
                  return (
                    <div
                      key={booking._id}
                      style={{
                        border: `2px solid ${statusStyle.border}`,
                        borderRadius: "10px",
                        padding: "20px",
                        marginBottom: "15px",
                        backgroundColor: statusStyle.bg
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                        <div style={{ flex: 1 }}>
                          <p style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "10px" }}>
                            {ride.source.city} → {ride.destination.city}
                          </p>
                          <p><strong>Date:</strong> {new Date(ride.date).toLocaleDateString()}</p>
                          <p><strong>Time:</strong> {ride.time}</p>
                          <p><strong>Price:</strong> ₹{ride.pricePerSeat} per seat</p>
                          <p style={{ marginTop: "10px" }}>
                            <span style={{
                              padding: "5px 12px",
                              borderRadius: "15px",
                              backgroundColor: statusStyle.border,
                              color: "white",
                              fontSize: "14px",
                              fontWeight: "bold"
                            }}>
                              {booking.status}
                            </span>
                          </p>
                          <p style={{ fontSize: "12px", color: "#666", marginTop: "10px" }}>
                            Requested: {new Date(booking.createdAt).toLocaleString()}
                          </p>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                          <button
                            onClick={() => navigate(`/chat/${ride._id}`)}
                            style={{
                              padding: "6px 12px",
                              backgroundColor: "#2196F3",
                              color: "white",
                              border: "none",
                              borderRadius: "5px",
                              cursor: "pointer",
                              fontSize: "14px"
                            }}
                          >
                            💬 Chat with Driver
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {acceptedBookings.length > 0 && (
              <div style={{ marginBottom: "30px" }}>
                <h3 style={{ color: "#4CAF50", marginBottom: "15px" }}>Confirmed Bookings ({acceptedBookings.length})</h3>
                {acceptedBookings.map((booking) => {
                  const statusStyle = getStatusColor(booking.status);
                  const ride = booking.rideId;
                  return (
                    <div
                      key={booking._id}
                      style={{
                        border: `2px solid ${statusStyle.border}`,
                        borderRadius: "10px",
                        padding: "20px",
                        marginBottom: "15px",
                        backgroundColor: statusStyle.bg
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                        <div style={{ flex: 1 }}>
                          <p style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "10px" }}>
                            {ride.source.city} → {ride.destination.city}
                          </p>
                          <p><strong>Date:</strong> {new Date(ride.date).toLocaleDateString()}</p>
                          <p><strong>Time:</strong> {ride.time}</p>
                          <p><strong>Price:</strong> ₹{ride.pricePerSeat} per seat</p>
                          <p style={{ marginTop: "10px" }}>
                            <span style={{
                              padding: "5px 12px",
                              borderRadius: "15px",
                              backgroundColor: statusStyle.border,
                              color: "white",
                              fontSize: "14px",
                              fontWeight: "bold"
                            }}>
                              {booking.status}
                            </span>
                          </p>
                          <p style={{ fontSize: "12px", color: "#666", marginTop: "10px" }}>
                            Booked: {new Date(booking.updatedAt).toLocaleString()}
                          </p>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                          <button
                            onClick={() => navigate(`/chat/${ride._id}`)}
                            style={{
                              padding: "6px 12px",
                              backgroundColor: "#2196F3",
                              color: "white",
                              border: "none",
                              borderRadius: "5px",
                              cursor: "pointer",
                              fontSize: "14px"
                            }}
                          >
                            💬 Chat with Driver
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {rejectedBookings.length > 0 && (
              <div style={{ marginBottom: "30px" }}>
                <h3 style={{ color: "#999", marginBottom: "15px" }}>Rejected Requests ({rejectedBookings.length})</h3>
                {rejectedBookings.map((booking) => {
                  const statusStyle = getStatusColor(booking.status);
                  const ride = booking.rideId;
                  return (
                    <div
                      key={booking._id}
                      style={{
                        border: `1px solid ${statusStyle.border}`,
                        borderRadius: "10px",
                        padding: "20px",
                        marginBottom: "15px",
                        backgroundColor: statusStyle.bg,
                        opacity: 0.7
                      }}
                    >
                      <p style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "10px" }}>
                        {ride.source.city} → {ride.destination.city}
                      </p>
                      <p><strong>Date:</strong> {new Date(ride.date).toLocaleDateString()}</p>
                      <p><strong>Time:</strong> {ride.time}</p>
                      <p style={{ marginTop: "10px" }}>
                        <span style={{
                          padding: "5px 12px",
                          borderRadius: "15px",
                          backgroundColor: statusStyle.border,
                          color: "white",
                          fontSize: "14px",
                          fontWeight: "bold"
                        }}>
                          {booking.status}
                        </span>
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
};

export default MyBookings;

