import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { searchRides } from "../api/rides";
import { requestRide } from "../api/requests";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/navbar";
import "../styles/ridesPage.css";

const RidesPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [rides, setRides] = useState([]);
  const [bookingRideId, setBookingRideId] = useState(null);

  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const from = query.get("from");
    const to = query.get("to");
    const date = query.get("date");
    const passengers = query.get("passengers");

    if (from && to && date && passengers) {
      const fetchRides = async () => {
        try {
          const res = await searchRides({ from, to, date, passengers });
          setRides(res.data);
        } catch (err) {
          console.error("Failed to fetch rides:", err);
          alert("Failed to fetch rides");
        }
      };
      fetchRides();
    }
  }, [location.search]);

  const handleBookRide = async (rideId) => {
    // Check if user is logged in
    if (!user) {
      // Redirect to login with return URL
      const currentPath = location.pathname + location.search;
      navigate("/login", { state: { returnUrl: currentPath } });
      return;
    }

    // User is logged in, proceed with booking
    try {
      setBookingRideId(rideId);
      await requestRide(rideId);
      alert("Ride requested successfully! The driver will review your request.");
      
      // Refresh the rides list to update available seats
      const query = new URLSearchParams(location.search);
      const from = query.get("from");
      const to = query.get("to");
      const date = query.get("date");
      const passengers = query.get("passengers");
      
      if (from && to && date && passengers) {
        const res = await searchRides({ from, to, date, passengers });
        setRides(res.data);
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Failed to request ride";
      alert(errorMessage);
    } finally {
      setBookingRideId(null);
    }
  };

  return (
    <>
      <Navbar />
      <div className="rides-page">
        <h2>Available Rides</h2>
      <div className="ride-list">
        {rides.length === 0 && <p style={{ textAlign: 'center', fontSize: '18px' }}>No rides available.</p>}

        {rides.map((ride) => (
          <div key={ride._id} className="ride-card">
            <div className="ride-info">
              <p className="city-emoji">
                <strong>{ride.source.city} → {ride.destination.city}</strong>
              </p>
              <p className="date-emoji">{new Date(ride.date).toLocaleDateString()}</p>
              <p className="time-emoji">{ride.time}</p>
              <p className="seats-emoji">{ride.availableSeats} seats available</p>
              <p className="price-emoji">₹{ride.pricePerSeat} per seat</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {user && (
                <button
                  onClick={() => navigate(`/chat/${ride._id}`)}
                  style={{
                    padding: "10px 20px",
                    backgroundColor: "#FF9800",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}
                >
                  💬 Chat with Driver
                </button>
              )}
              <button 
                onClick={() => handleBookRide(ride._id)}
                disabled={bookingRideId === ride._id || ride.availableSeats === 0}
              >
                {bookingRideId === ride._id ? "Booking..." : ride.availableSeats === 0 ? "No Seats Available" : "Book Ride"}
              </button>
            </div>
          </div>
        ))}
      </div>
      </div>
    </>
  );
};

export default RidesPage;
