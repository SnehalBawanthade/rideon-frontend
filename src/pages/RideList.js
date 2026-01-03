import { requestRide } from "../api/requests";

const RideList = ({ rides }) => {
  const handleBookRide = async (rideId) => {
    try {
      await requestRide(rideId);
      alert("🚗 Ride request sent successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed");
    }
  };

  if (!rides.length) {
    return <p>No rides available 😕</p>;
  }

  return (
    <div className="rides-container">
      {rides.map((ride) => (
        <div className="ride-card" key={ride._id}>
          <h3>🚘 {ride.source.city} → {ride.destination.city}</h3>
          <p>📅 {new Date(ride.date).toDateString()}</p>
          <p>⏰ {ride.time}</p>
          <p>💺 Seats Available: {ride.availableSeats}</p>
          <p>💰 ₹{ride.pricePerSeat} per seat</p>

          <button
            className="book-btn"
            onClick={() => handleBookRide(ride._id)}
          >
            Book Ride 🚕
          </button>
        </div>
      ))}
    </div>
  );
};

export default RideList;
