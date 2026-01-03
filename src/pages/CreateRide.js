import { useState } from "react";
import { createRide } from "../api/rides";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";
import "../styles/createRide.css";

const CreateRide = () => {
  const [form, setForm] = useState({
    source: "",
    destination: "",
    date: "",
    time: "",
    totalSeats: "",
    pricePerSeat: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createRide({
        source: { city: form.source },
        destination: { city: form.destination },
        date: form.date,
        time: form.time,
        totalSeats: Number(form.totalSeats),
        availableSeats: Number(form.totalSeats),
        pricePerSeat: Number(form.pricePerSeat),
      });

      alert("Ride published successfully 🚗");
      navigate("/driver/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to publish ride");
    }
  };

  return (
    <>
      <Navbar />
      <div className="create-ride-page">
        <div className="create-ride-card">
        <h2>Publish a Ride</h2>
        <p className="subtitle">Share your ride and earn money</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>From</label>
            <input
              name="source"
              placeholder="Source city"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>To</label>
            <input
              name="destination"
              placeholder="Destination city"
              onChange={handleChange}
              required
            />
          </div>

          <div className="row">
            <div className="form-group">
              <label>Date</label>
              <input type="date" name="date" onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Time</label>
              <input
                name="time"
                placeholder="08:30 AM"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="row">
            <div className="form-group">
              <label>Total Seats</label>
              <input
                type="number"
                name="totalSeats"
                min="1"
                max="6"
                placeholder="1–6"
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Price per Seat (₹)</label>
              <input
                type="number"
                name="pricePerSeat"
                placeholder="₹"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button type="submit">Publish Ride</button>
        </form>
        </div>
      </div>
    </>
  );
};

export default CreateRide;
