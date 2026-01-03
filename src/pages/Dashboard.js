import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      {/* Top Bar */}
      <div className="dashboard-header">
        <h2>RideOn 🚘</h2>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        <h3>Welcome, {user?.name} 👋</h3>
        <p className="role-text">Role: {user?.role}</p>

        <div className="dashboard-cards">
          {user?.role === "DRIVER" && (
            <>
              <div
                className="dashboard-card"
                onClick={() => navigate("/create-ride")}
              >
                <h4>🚗 Create Ride</h4>
                <p>Offer a ride to passengers</p>
              </div>
            </>
          )}

          <div
            className="dashboard-card"
            onClick={() => navigate("/rides")}
          >
            <h4>🔍 Find Rides</h4>
            <p>Search available rides</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
