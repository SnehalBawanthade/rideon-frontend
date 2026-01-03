import { useEffect, useState } from "react";
import { getRideRequests, respondToRequest } from "../api/requests";

const RideRequests = ({ rideId }) => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    const res = await getRideRequests(rideId);
    setRequests(res.data);
  };

  const handleAction = async (id, action) => {
    await respondToRequest(id, action);
    alert(`Request ${action.toLowerCase()}ed`);
    fetchRequests();
  };

  return (
    <div>
      <h3>📨 Ride Requests</h3>

      {requests.length === 0 && <p>No requests yet</p>}

      {requests.map((r) => (
        <div key={r._id} style={{ borderBottom: "1px solid #ccc", padding: "10px" }}>
          <p>👤 {r.passengerId.name} ({r.passengerId.email})</p>
          <p>Status: {r.status}</p>

          {r.status === "PENDING" && (
            <>
              <button onClick={() => handleAction(r._id, "ACCEPT")}>
                ✅ Accept
              </button>
              <button onClick={() => handleAction(r._id, "REJECT")}>
                ❌ Reject
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default RideRequests;
